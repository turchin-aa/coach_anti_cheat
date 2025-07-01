import Image from 'next/image'
import Link from 'next/link'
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
                <Link href="/">
                    <span className="font-mono font-semibold text-white text-[37px]">
                        Coach Anti-cheat
                    </span>
                </Link>
            </div>
            <div className="flex items-center">
                <SettingsMenu />
            </div>
        </header>
    )
}
