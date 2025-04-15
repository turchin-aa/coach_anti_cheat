'use client'

import React from 'react'

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'

type PlayerData = {
    nickname: string
    cheaterPercent: string | number
    avgAccuracy: string | number
    noOpenAvgAccuracy: string | number
    abnormalMoves: string | number
    avgTime: string | number
    totalMoves: string | number
    accExistenceDays: string | number
    totalAccGames: string | number
    fastMovesPercent: string | number
    totalSwissGames: string | number
}

const columnHelper = createColumnHelper<PlayerData>()

const columns = [
    columnHelper.accessor('nickname', { header: 'Nick' }),
    columnHelper.accessor('cheaterPercent', { header: '% Cheater' }),
    columnHelper.accessor('avgAccuracy', { header: '% Acc' }),
    columnHelper.accessor('noOpenAvgAccuracy', { header: '% NoOpen Acc' }),
    columnHelper.accessor('abnormalMoves', { header: '# Abn Moves' }),
    columnHelper.accessor('avgTime', { header: 'Avg Time (s)' }),
    columnHelper.accessor('totalMoves', { header: '# Moves' }),
    columnHelper.accessor('accExistenceDays', { header: 'Days Active' }),
    columnHelper.accessor('totalAccGames', { header: '# Games' }),
    columnHelper.accessor('fastMovesPercent', { header: '% Fast (<15s)' }),
    columnHelper.accessor('totalSwissGames', { header: '# Swiss' }),
]

const mockRow: PlayerData = {
    nickname: 'Example',
    cheaterPercent: '5.12%',
    avgAccuracy: '82.4%',
    noOpenAvgAccuracy: '79.1%',
    abnormalMoves: '3',
    avgTime: '8.2',
    totalMoves: '134',
    accExistenceDays: '512',
    totalAccGames: '241',
    fastMovesPercent: '34.8%',
    totalSwissGames: '17',
}

const data: PlayerData[] = Array.from({ length: 30 }, () => mockRow)

export default function PlayerStatsTable() {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className="w-[55%] rounded-[1rem] overflow-hidden ml-8">
            <div className="overflow-x-auto overflow-y-auto scrollbar-none max-h-[400px] [&::-webkit-scrollbar]:hidden">
                <table className="w-full border-separate border-spacing-0 table-fixed text-center">
                    <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th
                                        key={header.id}
                                        className={[
                                            'sticky top-0 z-[1] bg-[#2f6597] text-white px-1 py-2',
                                            header.id.includes('nickname') ? 'w-[18%]' : 'w-[9%]',
                                        ].join('')}>
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map(row => (
                            <tr key={row.id}>
                                {row.getVisibleCells().map(cell => (
                                    <td
                                        key={cell.id}
                                        className={[
                                            'bg-white text-black border border-[1.4px] border-[#2f6597] p-[0.2rem]',
                                            cell.column.id.includes('nickname')
                                                ? 'w-[18%]'
                                                : 'w-[9%]',
                                        ].join('')}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
