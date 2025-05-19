import Image from 'next/image'

import shieldImage from '../../assets/shield.png'
import SettingsMenu from './SettingsMenu'

export default function Header() {
    return (
        <header className="flex justify-between items-center bg-[#3773ab] p-[25px_20px] m-0">
            <div className="flex items-center gap-2">
                <Image
                    src={shieldImage}
                    alt="Shield icon"
                    width={44}
                    height={44}
                />
                <span className="font-mono font-semibold text-white text-[37px]">
                    Coach Anti-cheat
                </span>
            </div>
            <div className="flex items-center">
                <SettingsMenu />
            </div>
        </header>
    )
}
