import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
	'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap',
	{
		variants: {
			variant: {
				// Shipped / live
				solid:
					'border-transparent bg-primary text-primary-foreground',
				// In progress / accented but calm
				soft: 'border-transparent bg-accent-soft text-accent-soft-foreground',
				// Neutral / planned
				outline: 'border-border text-muted-foreground',
			},
		},
		defaultVariants: { variant: 'outline' },
	},
);

function Badge({
	className,
	variant,
	...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
	return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
