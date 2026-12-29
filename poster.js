q('#download').onclick=async function(){
 this.disabled=true;
 try{
 const art=q('.meeting img');await art.decode();
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.width=1600;
 const lines=[];
 function wrap(text,font,width){
   ctx.font=font;let line='';
   for(const word of text.split(' ')){
     if(ctx.measureText(line+' '+word).width>width&&line){lines.push(line);line=''}
     if(ctx.measureText(word).width>width){
       for(const ch of word){if(ctx.measureText(line+ch).width>width){lines.push(line);line=''}line+=ch}
     }else line+=(line?' ':'')+word;
   }
   if(line) lines.push(line);
 }
 const visions=Array.from(q('#visions').children,n=>n.textContent);
 const font='italic 52px Georgia, serif';
 wrap(q('blockquote').textContent,font,1290);
 canvas.height=1390+visions.length*63+lines.length*70;
 ctx.fillStyle='#fff7e6';ctx.fillRect(0,0,1600,canvas.height);
 ctx.strokeStyle='#ad864a';ctx.lineWidth=2;
 for(const edge of [30,42])ctx.strokeRect(edge,edge,1600-edge*2,canvas.height-edge*2);
 ctx.textAlign='center';
 function line(t,y,f,c='#392820'){ctx.font=f;ctx.fillStyle=c;ctx.fillText(t,800,y,1350)}
 const small='bold 27px Arial, sans-serif';
 line('2 0 2 7     /     A   V I S I O N   F O R   H U M A N I T Y',125,small,'#86572c');
 line('The Creation of Tomorrow',250,'italic 108px Georgia, serif');
 ctx.drawImage(art,96,310,1408,792);
 let y=1190;
 for(const v of visions){line(v,y,'45px Georgia, serif','#20534d');y+=63}
 line('✦    M Y   P A R T   I N   I T    ✦',y+42,small,'#86572c');
 for(const t of lines){y+=70;line(t,y+60,font)}
 const link=document.createElement('a');link.download='My-2027-Vision.png';link.href=canvas.toDataURL();link.click();
 }catch{this.textContent='Try again or save as PDF'}finally{this.disabled=false}
};
