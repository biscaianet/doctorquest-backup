import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary-500 text-white hover:bg-primary-600',
        secondary:
          'border-transparent bg-secondary-100 text-secondary-900 hover:bg-secondary-200',
        destructive:
          'border-transparent bg-red-500 text-white hover:bg-red-600',
        outline: 'text-neutral-900 border-neutral-200 hover:bg-neutral-100',
        success:
          'border-transparent bg-green-500 text-white hover:bg-green-600',
        warning:
          'border-transparent bg-yellow-500 text-white hover:bg-yellow-600',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

interface AchievementBadgeProps extends BadgeProps {
  icon?: React.ReactNode
  label: string
  earned?: boolean
}

function AchievementBadge({
  icon,
  label,
  earned = false,
  className,
  ...props
}: AchievementBadgeProps) {
  return (
    <Badge
      variant={earned ? 'success' : 'outline'}
      className={cn(
        'flex items-center gap-1.5 px-3 py-1.5 text-sm',
        !earned && 'opacity-50',
        className
      )}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{label}</span>
    </Badge>
  )
}

export { Badge, AchievementBadge, badgeVariants }