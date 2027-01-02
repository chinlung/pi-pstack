import { exec } from "node:child_process";

/** Shows the last commit of a branch. `branch` is the branch name of the pull request being read. */
export function lastCommit(branch: string): Promise<string> {
	return new Promise((resolve, reject) => {
		exec(`git log -1 --oneline ${branch}`, (error, stdout) => (error ? reject(error) : resolve(stdout)));
	});
}
