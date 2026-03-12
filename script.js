"use strict";

const board = document.getElementById("board");

let selected = null;
let moves = [];

let pieces = {
"0-0":"♜","0-1":"♞","0-2":"♝","0-3":"♛","0-4":"♚","0-5":"♝","0-6":"♞","0-7":"♜",
"1-0":"♟","1-1":"♟","1-2":"♟","1-3":"♟","1-4":"♟","1-5":"♟","1-6":"♟","1-7":"♟",

"6-0":"♙","6-1":"♙","6-2":"♙","6-3":"♙","6-4":"♙","6-5":"♙","6-6":"♙","6-7":"♙",
"7-0":"♖","7-1":"♘","7-2":"♗","7-3":"♕","7-4":"♔","7-5":"♗","7-6":"♘","7-7":"♖"
};

function getColor(piece){

const white=["♙","♖","♘","♗","♕","♔"];

if(white.includes(piece)){
return "white";
}

return "black";
}

function createBoard(){

for(let r=0;r<8;r++){

for(let c=0;c<8;c++){

const cell=document.createElement("div");

cell.classList.add("cell");

if((r+c)%2===0){
cell.classList.add("white");
}else{
cell.classList.add("black");
}

cell.dataset.row=r;
cell.dataset.col=c;

const key=r+"-"+c;

if(pieces[key]){
cell.textContent=pieces[key];
}

cell.addEventListener("click",cellClick);

board.appendChild(cell);

}
}
}

function clearHighlights(){

document.querySelectorAll(".cell").forEach(cell=>{
cell.classList.remove("move");
cell.classList.remove("selected");
});

moves=[];
}

function highlight(r,c,piece){

if(r<0||r>7||c<0||c>7) return;

const key=r+"-"+c;

const targetPiece=pieces[key];

if(targetPiece){

if(getColor(targetPiece)===getColor(piece)){
return;
}

const cell=document.querySelector(`[data-row="${r}"][data-col="${c}"]`);

cell.classList.add("move");
moves.push(key);

return;
}

const cell=document.querySelector(`[data-row="${r}"][data-col="${c}"]`);

cell.classList.add("move");
moves.push(key);
}

function lineMoves(r,c,dr,dc,piece){

let nr=r+dr;
let nc=c+dc;

while(nr>=0 && nr<8 && nc>=0 && nc<8){

const key=nr+"-"+nc;

if(pieces[key]){

if(getColor(pieces[key])!==getColor(piece)){
highlight(nr,nc,piece);
}

break;
}

highlight(nr,nc,piece);

nr+=dr;
nc+=dc;
}
}

function knightMoves(r,c,piece){

const m=[
[2,1],[2,-1],[-2,1],[-2,-1],
[1,2],[1,-2],[-1,2],[-1,-2]
];

m.forEach(x=>highlight(r+x[0],c+x[1],piece));
}

function kingMoves(r,c,piece){

for(let dr=-1;dr<=1;dr++){
for(let dc=-1;dc<=1;dc++){

if(dr!==0 || dc!==0){
highlight(r+dr,c+dc,piece);
}

}
}
}

function pawnMoves(r,c,piece){

if(piece==="♙"){
highlight(r-1,c,piece);
}

if(piece==="♟"){
highlight(r+1,c,piece);
}
}

function showMoves(r,c,piece){

if(piece==="♘"||piece==="♞"){
knightMoves(r,c,piece);
}

if(piece==="♔"||piece==="♚"){
kingMoves(r,c,piece);
}

if(piece==="♙"||piece==="♟"){
pawnMoves(r,c,piece);
}

if(piece==="♖"||piece==="♜"){
lineMoves(r,c,1,0,piece);
lineMoves(r,c,-1,0,piece);
lineMoves(r,c,0,1,piece);
lineMoves(r,c,0,-1,piece);
}

if(piece==="♗"||piece==="♝"){
lineMoves(r,c,1,1,piece);
lineMoves(r,c,-1,-1,piece);
lineMoves(r,c,1,-1,piece);
lineMoves(r,c,-1,1,piece);
}

if(piece==="♕"||piece==="♛"){
lineMoves(r,c,1,0,piece);
lineMoves(r,c,-1,0,piece);
lineMoves(r,c,0,1,piece);
lineMoves(r,c,0,-1,piece);
lineMoves(r,c,1,1,piece);
lineMoves(r,c,-1,-1,piece);
lineMoves(r,c,1,-1,piece);
lineMoves(r,c,-1,1,piece);
}
}

function movePiece(from,to){

pieces[to]=pieces[from];
delete pieces[from];

drawPieces();
}

function drawPieces(){

document.querySelectorAll(".cell").forEach(cell=>{
cell.textContent="";
});

for(const key in pieces){

const [r,c]=key.split("-");

const cell=document.querySelector(`[data-row="${r}"][data-col="${c}"]`);

cell.textContent=pieces[key];
}
}

function cellClick(e){

const r=parseInt(e.currentTarget.dataset.row);
const c=parseInt(e.currentTarget.dataset.col);

const key=r+"-"+c;

if(selected && moves.includes(key)){

movePiece(selected,key);

selected=null;

clearHighlights();

return;
}

clearHighlights();

if(pieces[key]){

selected=key;

e.currentTarget.classList.add("selected");

showMoves(r,c,pieces[key]);
}
}

createBoard();