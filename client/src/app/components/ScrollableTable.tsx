'use client';

import React from 'react';

import {
	createColumnHelper,
	flexRender,
	getCoreRowModel,
	useReactTable,
} from '@tanstack/react-table';

import styles from '../module_styling/ScrollableTable.module.css';

type PlayerData = {
  nickname: string;
  cheaterPercent: string | number;
  avgAccuracy: string | number;
  noOpenAvgAccuracy: string | number;
  abnormalMoves: string | number;
  avgTime: string | number;
  totalMoves: string | number;
  accExistenceDays: string | number;
  totalAccGames: string | number;
  fastMovesPercent: string | number;
  totalSwissGames: string | number;
};

const columnHelper = createColumnHelper<PlayerData>();

const columns = [
  columnHelper.accessor('nickname', { header: 'Nickname' }),
  columnHelper.accessor('cheaterPercent', { header: '% cheater' }),
  columnHelper.accessor('avgAccuracy', { header: '% avg accuracy' }),
  columnHelper.accessor('noOpenAvgAccuracy', { header: '% no open avg accuracy' }),
  columnHelper.accessor('abnormalMoves', { header: '# abnormal moves' }),
  columnHelper.accessor('avgTime', { header: 'time avg (sec)' }),
  columnHelper.accessor('totalMoves', { header: '# total moves' }),
  columnHelper.accessor('accExistenceDays', { header: 'acc existence (days)' }),
  columnHelper.accessor('totalAccGames', { header: '# total acc games' }),
  columnHelper.accessor('fastMovesPercent', { header: '% fast moves (<15 sec)' }),
  columnHelper.accessor('totalSwissGames', { header: '# total swiss games' }),
];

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
};

const data: PlayerData[] = Array.from({ length: 30 }, () => mockRow);

export default function PlayerStatsTable() {
    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
    });

    return (
      <div className={styles.componentWrapper}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      className={`${styles.tableHead} ${header.id.includes('nickname') ? styles.nicknameColumn : ''}`}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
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
                      className={`${styles.tableBody} ${cell.column.id.includes('nickname') ? styles.nicknameColumn : ''}`}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
