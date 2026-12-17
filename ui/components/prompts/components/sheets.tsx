import { LazyMount } from "@/components/ui/lazyMount";
import { useActionParam } from "@/hooks/useActionParam";
import { lazy } from "react";
import { usePromptContext } from "../context";

export const prefetchFolderSheet = () => {
	void import("../sheets/folderSheet");
};
export const prefetchPromptSheet = () => {
	void import("../sheets/promptSheet");
};
export const prefetchCommitVersionSheet = () => {
	void import("../sheets/commitVersionSheet");
};

const FolderSheet = lazy(() => import("../sheets/folderSheet").then((mod) => ({ default: mod.FolderSheet })));
const PromptSheet = lazy(() => import("../sheets/promptSheet").then((mod) => ({ default: mod.PromptSheet })));
const CommitVersionSheet = lazy(() => import("../sheets/commitVersionSheet").then((mod) => ({ default: mod.CommitVersionSheet })));

export function PromptSheets() {
	const { folderSheet, setFolderSheet, promptSheet, setPromptSheet, commitSheet, setCommitSheet, setUrlState, canCreate } =
		usePromptContext();
	useActionParam("create", () => setPromptSheet({ open: true }), { isOpen: promptSheet.open, enabled: canCreate });
	useActionParam("create-folder", () => setFolderSheet({ open: true }), { isOpen: folderSheet.open, enabled: canCreate });

	return (
		<>
			<LazyMount open={folderSheet.open}>
				<FolderSheet
					open={folderSheet.open}
					onOpenChange={(open) => setFolderSheet({ ...folderSheet, open })}
					folder={folderSheet.folder}
					onSaved={() => {}}
				/>
			</LazyMount>

			<LazyMount open={promptSheet.open}>
				<PromptSheet
					open={promptSheet.open}
					onOpenChange={(open) => setPromptSheet({ ...promptSheet, open })}
					prompt={promptSheet.prompt}
					folderId={promptSheet.folderId}
					onSaved={(newPromptId) => {
						if (newPromptId) {
							setUrlState({ promptId: newPromptId, sessionId: null, versionId: null });
						}
					}}
				/>
			</LazyMount>

			{commitSheet.session && (
				<LazyMount open={commitSheet.open}>
					<CommitVersionSheet
						open={commitSheet.open}
						onOpenChange={(open) => setCommitSheet({ ...commitSheet, open })}
						session={commitSheet.session}
						onCommitted={(versionId) => {
							setUrlState({ versionId, sessionId: null });
						}}
					/>
				</LazyMount>
			)}
		</>
	);
}