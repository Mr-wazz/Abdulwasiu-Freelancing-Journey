#!/bin/bash
# Builds the FTLR "3 moves when you land" reel from Leah's IMG_6114.MOV.
# Run overlays.sh first (text cards). Output: ../FTLR-Reel-3-Moves-When-You-Land.mp4
set -e
cd "$(dirname "$0")"
FF=../../tools/bin/ffmpeg
SRC=../../FTLR-media/reel-clips/IMG_6114.MOV
END=../../FTLR-media/videos/8da4453c-VID-20261216-WA0237.mp4
T=${TMPDIR:-/tmp}/ftlrreel; mkdir -p $T
ENC="-c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -ac 2"
seg() { # name start dur overlay.png
  local fo=$(echo "$3 - 0.12" | bc)
  $FF -v error -y -ss $2 -t $3 -i $SRC -loop 1 -t $3 -i $4 -filter_complex \
    "[0:v]crop=864:1536:90:280,scale=1080:1920:flags=lanczos,fps=30[v];[1:v]format=rgba,fade=t=in:st=0:d=0.25:alpha=1[o];[v][o]overlay=0:0:shortest=1,format=yuv420p[out]" \
    -map "[out]" -map 0:a -af "loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=in:st=0:d=0.08,afade=t=out:st=$fo:d=0.12,aresample=48000" \
    $ENC -t $3 $T/$1.mp4
}
seg 1 0.70 8.40 hook.png      # Leah's hook
seg 2 22.35 11.28 m1.png      # Lunge with a twist
seg 3 50.80 17.60 m2.png       # 90/90 hip switch (incl. setup + what it is for)
seg 4 98.40 18.60 m3.png       # Cobra to Child's Pose (one full rep)
seg 5 140.66 7.94 out.png     # Comment START
# end card: App Store logo reveal, silent
$FF -v error -y -ss 1.5 -t 4 -i $END -loop 1 -t 4 -i end.png -f lavfi -t 4 -i anullsrc=r=48000:cl=stereo -filter_complex \
  "[0:v]scale=1080:1920:flags=lanczos,fps=30,fade=t=in:st=0:d=0.3[v];[v][1:v]overlay=0:0:shortest=1,format=yuv420p[out]" \
  -map "[out]" -map 2:a $ENC -t 4 $T/6.mp4
printf "file '%s'\n" $T/1.mp4 $T/2.mp4 $T/3.mp4 $T/4.mp4 $T/5.mp4 $T/6.mp4 > $T/list.txt
$FF -v error -y -f concat -safe 0 -i $T/list.txt -c copy -movflags +faststart ../FTLR-Reel-3-Moves-When-You-Land.mp4
echo built
