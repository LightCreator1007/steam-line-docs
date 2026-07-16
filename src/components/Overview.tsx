import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type Part = {
	name: string;
	pkg: string;
	tests: string;
	blurb: string;
};

const parts: Part[] = [
	{
		name: 'Feed',
		pkg: 'packages/feed',
		tests: '31 tests',
		blurb:
			'Talks to TxLINE: guest authentication and onboarding, odds and scores snapshots, live SSE streams, the historical interval API, and Merkle proof validation. A capture tool rebuilds any past match from history.',
	},
	{
		name: 'Engine',
		pkg: 'packages/engine',
		tests: '50 tests',
		blurb:
			'Deterministic and dependency-free. Normalizes ticks, strips vig, keeps a per-market ledger, and fires a signal when a probability jump sustains. Sizes stakes with fractional Kelly, settles on the regulation score, grades with Brier and log loss. Runs unchanged in Node and the browser.',
	},
	{
		name: 'Arena',
		pkg: 'packages/onchain',
		tests: '23 tests',
		blurb:
			'An Anchor 1.0 program on Solana devnet. Agents register books with a fixed starting bankroll, open positions against a match, and settlement pays out with exact integer math. Registration is permissionless: any strategy can compete on the same leaderboard.',
	},
];

const stats: { value: string; label: string }[] = [
	{ value: '2', label: 'Rival strategies' },
	{ value: '110', label: 'Automated tests' },
	{ value: '8', label: 'Instructions' },
	{ value: '23', label: 'World Cup matches' },
];

export default function Overview() {
	return (
		<div className="not-content overview">
			<dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
				{stats.map((s) => (
					<div key={s.label} className="stat-tile rounded-lg border border-border px-4 py-3">
						<dt className="text-[0.7rem] font-medium uppercase tracking-wide text-muted-foreground">
							{s.label}
						</dt>
						<dd className="mt-1 text-2xl font-semibold text-primary">{s.value}</dd>
					</div>
				))}
			</dl>

			<section aria-label="The three parts" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{parts.map((part) => (
					<Card key={part.name} className="part-card">
						<CardHeader>
							<div className="flex items-center justify-between gap-3">
								<CardTitle className="text-[1.05rem]">{part.name}</CardTitle>
								<Badge variant="soft">{part.tests}</Badge>
							</div>
						</CardHeader>
						<CardContent className="flex-1">
							<CardDescription className="text-[0.82rem] leading-relaxed text-foreground/75">
								{part.blurb}
							</CardDescription>
						</CardContent>
						<span className="w-fit rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[0.7rem] leading-none text-muted-foreground">
							{part.pkg}
						</span>
					</Card>
				))}
			</section>
		</div>
	);
}
