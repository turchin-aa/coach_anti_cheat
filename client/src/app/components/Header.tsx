import Image from 'next/image'

import settingsImage from '../../assets/settings.png'
import shieldImage from '../../assets/shield.png'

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
                <button className="bg-transparent border-0 cursor-pointer">
                    <Image
                        src={settingsImage}
                        alt="Settings"
                        width={32}
                        height={32}
                    />
                </button>
            </div>
        </header>
    )
}
