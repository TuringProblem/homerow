#!/bin/bash

# Author: TuringProblem
#
function githubPush() {
  local input="$1"

  git add .
  echo "Enter message: "
  read message
  git commit -m "${message}" 
  if  [[ "$input" -eq 1 ]]; then
    git push
  fi
}

function executeCommand () {
  local value="$1"
  githubPush "$1"
  return 0;
}

case "$1" in
  "hard-commit") executeCommand 1;;
  "commit") executeCommand 0;;
  "grab");;
  *) echo "no";;
esac
