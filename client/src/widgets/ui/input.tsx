import * as React from 'react'

import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
    (
        { className, type = 'text', placeholder = 'https://lichess.org/tournament', ...props },
        ref
    ) => {
        return (
            <input
                type={type}
                className={cn(
                    'flex h-9 w-full rounded-md border border-[#3773ab] bg-white px-4 py-2 text-base font-bold text-black shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
                    className
                )}
                ref={ref}
                placeholder={placeholder}
                {...props}
            />
        )
    }
)
Input.displayName = 'Input'

export { Input }
