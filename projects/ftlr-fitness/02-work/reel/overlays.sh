#!/bin/bash
# Renders the reel's text cards as transparent PNGs with headless Chrome
cd "$(dirname "$0")"
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
U=${TMPDIR:-/tmp}/ftlrchr
r(){ "$C" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --user-data-dir=$U --default-background-color=00000000 --window-size=1080,1920 --screenshot="$PWD/$1.png" "file://$PWD/ov.html?$2" 2>/dev/null; }
r hook "bigfirst=1&b=Long%20flight%20or%20drive%3F&s=Do%20these%203%20moves%20when%20you%20land&bs=84&ss=46"
r m1 "s=MOVE%201&b=Lunge%20with%20a%20twist"
r m2 "s=MOVE%202&b=90%2F90%20hip%20switch"
r m3 "s=MOVE%203&b=Cobra%20to%20Child%E2%80%99s%20Pose"
r out "bigfirst=1&b=Comment%20START&s=for%20my%20full%20mobility%20routine&bs=96&ss=46"
r end "top=1410&b=Comment%20START%20for%20the%20app%20link&bs=56"
