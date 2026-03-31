import { useEffect, useState } from "hono/jsx";
import type { JSX } from "hono/jsx/jsx-runtime";
import { getApiClient } from "@/api/client";

interface Sample {
	text: string;
	createdAt: string;
}

export default function IslandSample(): JSX.Element {
	const [samples, setSamples] = useState<Array<Sample>>([]);
	const [inputText, setInputText] = useState("");
	const [loading, setLoading] = useState(false);

	const fetchSamples = async () => {
		const api = getApiClient();
		const res = await api.v1.sample.$get();
		if (res.ok) {
			const data = await res.json();
			setSamples(data);
		}
	};

	useEffect(() => {
		fetchSamples();
	}, []);

	const handleSubmit = async (e: Event) => {
		e.preventDefault();
		if (!inputText.trim()) return;
		setLoading(true);
		const api = getApiClient();
		const res = await api.v1.sample.$post({ json: { text: inputText } });
		if (res.ok) {
			setInputText("");
			await fetchSamples();
		}
		setLoading(false);
	};

	return (
		<div class="space-y-6">
			<div>
				<h2 class="text-lg font-semibold mb-2">サンプル一覧</h2>
				{samples.length === 0 ? (
					<p data-testid="sample-empty" class="text-neutral-500 text-sm">
						データがありません
					</p>
				) : (
					<ul data-testid="sample-list" class="space-y-2">
						{samples.map((s, i) => (
							<li
								key={i}
								data-testid="sample-item"
								class="p-3 rounded border border-neutral-200 dark:border-neutral-700 text-sm"
							>
								<span>{s.text}</span>
								<span class="ml-2 text-neutral-400">
									{new Date(s.createdAt).toLocaleString()}
								</span>
							</li>
						))}
					</ul>
				)}
			</div>

			<form onSubmit={handleSubmit} aria-label="テキストを追加" class="space-y-2">
				<h2 class="text-lg font-semibold">テキストを追加</h2>
				<input
					data-testid="sample-input"
					type="text"
					value={inputText}
					onInput={(e) => {
						const target = e.target as HTMLInputElement;
						setInputText(target.value);
					}}
					class="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded text-sm"
					placeholder="テキストを入力"
				/>
				<button
					data-testid="sample-submit"
					type="submit"
					disabled={loading}
					class="px-4 py-2 bg-blue-600 text-white rounded text-sm disabled:opacity-50"
				>
					{loading ? "送信中..." : "追加"}
				</button>
			</form>
		</div>
	);
}
