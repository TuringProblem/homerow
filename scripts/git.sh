#!/bin/bash

# Author: TuringProblem

function executeCommand () {
  echo "hello world"
  git add .
  echo "type a message: "
  read message
  git commit -m "${message}"
  return 0
}

case "$1" in
  "hard-commit") executeCommand;;
  "commit") ;;
  "grab");;
  *) echo "no";;
esac
