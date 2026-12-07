# Given a list of commits $COMMITS,
#  find all commits not merged into $BASE_REF

REF=""
OUTPUT=""
COUNT=""

read -r -a arr <<< "${COMMITS//$'\n'/ }"
for commit in "${arr[@]}"; do
  git fetch --depth=1 --quiet -- origin "$commit" || return
  sha=$(git rev-parse --verify 'FETCH_HEAD^{commit}') || return
  git merge-base --is-ancestor -- "$sha" "${BASE_REF:-origin/main}" && continue || {
    merge_base_status=$?
    [[ "$merge_base_status" -eq 1 ]] || return "$merge_base_status"
  }
  cherry_pick=$(
    git log -1 --basic-regexp --grep="^(cherry picked from commit $sha)$" --format='%H' --end-of-options "${BASE_REF:-origin/main}"
  ) || return
  [[ -z "$cherry_pick" ]] || continue
  short=$(git rev-parse --short "$sha") || return
  REF+="$sha "
  OUTPUT+="$short "
  COUNT=$((COUNT + 1))
done

OUTPUT=${OUTPUT% }
OUTPUT=${OUTPUT// /-}
