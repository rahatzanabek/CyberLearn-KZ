// Vector scenes for the 6 CyberLearn KZ micro-lessons. Render via films.py.
#include <cairo.h>
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

static cairo_t *c;
const double pi = acos(-1);
// Black and brushed gold, with warm coral reserved for risk indicators.
const int bg=0x090909, panel=0x201e1b, line=0x554831, gold=0xf2c365,
  white=0xfffbf2, gray=0xc8c4bb, red=0xff9483, champagne=0xffe3a3,
  copper=0xeeb374, accent=0xeac06c;
void color(int v,double alpha=1) {
  cairo_set_source_rgba(c,(v>>16)/255.,((v>>8)&255)/255.,(v&255)/255.,alpha);
}
void rect(double x,double y,double w,double h,int col,double r=0,double a=1) {
  if (w<=0||h<=0) return;
  r=min(r,min(w,h)*.5);
  color(col,a);
  if(!r) cairo_rectangle(c,x,y,w,h);
  else {
    cairo_new_sub_path(c);
    cairo_arc(c,x+w-r,y+r,r,-pi/2,0);cairo_arc(c,x+w-r,y+h-r,r,0,pi/2);
    cairo_arc(c,x+r,y+h-r,r,pi/2,pi);cairo_arc(c,x+r,y+r,r,pi,1.5*pi);
    cairo_close_path(c);
  }
  cairo_fill(c);
}
void dot(double x,double y,double r,int col,double a=1) {
  color(col,a); cairo_arc(c,x,y,r,0,2*pi);cairo_fill(c);
}
void stroke(double x,double y,double X,double Y,int col,int size=4) {
  color(col);cairo_set_line_width(c,size);
  cairo_move_to(c,x,y);cairo_line_to(c,X,Y);cairo_stroke(c);
}
void check(double x,double y,int col=gold,bool ok=true,double s=1) {
  dot(x,y,22*s,col);
  if(ok){stroke(x-10*s,y,x-3*s,y+7*s,bg,4*s);stroke(x-3*s,y+7*s,x+10*s,y-8*s,bg,4*s);}
  else for(int i:{-1,1})stroke(x-8*s,y-i*8*s,x+8*s,y+i*8*s,bg,4*s);
}
double measure(string s,int sz,bool bold=true) {
  cairo_select_font_face(c,"DejaVu Sans",CAIRO_FONT_SLANT_NORMAL,bold?CAIRO_FONT_WEIGHT_BOLD:CAIRO_FONT_WEIGHT_NORMAL);
  cairo_set_font_size(c,sz);
  cairo_text_extents_t box; cairo_text_extents(c,s.c_str(),&box);return box.x_advance;
}
void txt(double x,double y,string s,int size=30,int col=white,int align=0,bool bold=true) {
  double w=measure(s,size,bold);
  color(col); cairo_move_to(c,x-w*(1-align)*.5,y); cairo_show_text(c,s.c_str());
}
void pin(double x,double y,double t,int col) {
  dot(x,y,22+fmod(t,1.)*17,col,.20*(1-fmod(t,1.)));dot(x,y,13,col,.8);dot(x,y,6,bg);
}
void label(double x,double y,string s, int col,int width=145) {
  rect(x-width*.5,y-24,width,48,col,12);txt(x,y+9,s,24,bg);
}
void lock(double x,double y,int col) {
  color(col);cairo_set_line_width(c,8);cairo_arc(c,x,y-10,19,pi,2*pi);cairo_stroke(c);
  rect(x-29,y-12,58,43,col,9);dot(x,y+7,6,bg);stroke(x,y+7,x,y+16,bg);
}
double ease(double t) {t=clamp(t,0.,1.);return t*t*(3-2*t);}
string L(int lang,string ru,string kk,string en){return lang==0?ru:(lang==1?kk:en);}

void scene(int id,int st,int lang,double t) {
  double p=ease(t*1.5);
  // The small offset and pulse mark the start of a new step.
  cairo_save(c);cairo_translate(c,0,st?10*(1-p):0);
  if(id==1){
    rect(128,105,704,263,panel,25);
    rect(156,129,64,48,champagne,8);stroke(158,132,188,154,panel);stroke(188,154,217,132,panel);
    txt(244,164,L(lang,"Стипендия","Шәкіртақы","Scholarship"),29,white,1);
    label(703,154,"00:"+to_string(128-st*7-int(t)).substr(1),st==0?red:gray,125);
    stroke(158,200,802,200,line,2);
    txt(182,251,"campus.example",31,st>=1?gold:gray,1);
    if(st<3) {
      txt(182,318,"campus.example",31,white,1);
      double x=182+measure("campus.example",31);
      txt(x,318,".info.test",31,st==2?red:white,1);
      if(st==2)stroke(x,333,x+145*p,333,red);
      if(st<2)pin(747,st==0?308:241,t,st==0?copper:gold);
      else check(754,308,red,false);
    } else {
      label(441,308,L(lang,"Открыть закладку","Бетбелгіні ашу","Open bookmark"),gold,520);
      check(754,306);
    }
  }else if(id==2){
    rect(260,90,480,306,line,36);rect(268,98,464,290,panel,30);rect(440,108,120,12,bg,6);
    if(st<2) {
      lock(500,180,champagne);txt(500,261,L(lang,"Вход с нового устройства?","Жаңа құрылғыдан кіру?","New device sign-in?"),26);
      label(395,320,L(lang,"Нет","Жоқ","Deny"),red);
      label(605,320,L(lang,"Да","Иә","Allow"),st?0x9a8f79:gray);
      pin(st?316:500,320,t,st?red:champagne);
    }else{
      txt(500,175,L(lang,"Сеансы","Сеанстар","Sessions"),29);
      rect(295,196,410,65,bg,14);txt(318,239,"09:10    Mobile",26,gold,1);check(659,228);
      if(st==2){rect(295,275,410,65,bg,14);txt(318,318,"09:12    Linux  ?",26,red,1);pin(659,307,t,red);}
      else {check(500,309,gold,true,1.3);rect(442,353,116*p,4,gold);}
    }
  }else if(id==3){
    if(st<2) {
      txt(500,151,"https://campus.example",38);
      rect(128,202,182,112,line,14);rect(138,212,162,92,bg,7);stroke(118,323,320,323,champagne,10);
      txt(218,271,"@ •••",33,champagne);
      for(int i=0;i<3;i++){rect(688,199+i*45,186,38,line,8);dot(712,218+i*45,6,gold);}
      rect(325,235,345,48,st?0x493617:line,20);
      for(int i=0;i<4;i++){double x=350+fmod(i*75+60*t,300.);rect(x,251,21,15,st?gold:gray,4);}
      if(st) {dot(500,258,53,bg);lock(500,258,gold);}
    }else for(int i=0;i<2;i++){
      int y=176+i*118;rect(105,y-49,790,98,panel,20);lock(168,y,gold);
      txt(232,y+10,i?"https://campus-example.test":"https://campus.example",30,i&&st==3?red:white,1);
      if(st==3)check(822,y,i?red:gold,!i);else pin(824,y,t,champagne);
    }
  }else if(id==4){
    rect(128,102,744,270,panel,22);dot(201,168,39,accent);txt(201,180,"A",34,bg);
    txt(270,158,"Aliya",29,white,1);txt(270,192,"aliya@campus.example",25,st>=1?gold:gray,1,false);
    if(st==1)stroke(270,202,270+295*p,202,gold);
    if(st==0)pin(790,168,t,gold);else check(790,168);
    for(int i=0;i<3;i++){string roles[]={"VIEW","COMMENT","EDIT"};label(277+222*i,256,roles[i],st>=2&&i==1?gold:gray,203);}
    txt(175,336,L(lang,"Общая ссылка","Ортақ сілтеме","Public link"),24,white,1);
    rect(730,304,89,44,st==3?gold:red,22);dot(st==3?797-45*p:797,326,17,bg);txt(677,335,st==3?"OFF":"ON",23,st==3?gold:red);
  }else if(id==5){
    int xs[]={158,389,620,850};string time[]={"08:00","10:30","12:00","12:15"};
    stroke(111,213,892,213,line,8);stroke(111,213,112+780*ease(t*.58),213,st<2?champagne:gold,4);
    for(int i=0;i<4;i++){
      int x=xs[i];bool dim=st>0&&i==3;
      txt(x,165,time[i],32,dim?0x988f82:(i==2?red:white));dot(x,213,18,i==2?red:dim?line:champagne);
      if(i==2) {txt(x,225,"!",30,bg);txt(x,290,L(lang,"Сбой","Ақау","Fault"),23,red);}
      else if(st>=2&&i<2) {check(x,278);if(i==1)pin(x,213,t,gold);}
      else txt(x,289,".zip",25,dim?0x988f82:gray);
    }
    if(st<3)label(500,352,st<2?"12:00":"10:30  ✓",st<2?copper:gold,224);
    else label(500,352,"/restore/   ✓",gold,285);
  }else{
    rect(75,106,405,264,white,20);rect(87,118,381,211,0xe3bc74,12);dot(388,171,33,0xfff3c9);
    for(int i=0;i<2;i++){
      color(i?0x2d261e:0x806033);cairo_move_to(c,87,329);
      cairo_line_to(c,180+134*i,159+45*i);cairo_line_to(c,468,329);cairo_fill(c);
    }
    txt(277,358,st<2?"IMG_028.jpg":"share.jpg",22,bg);
    rect(510,119,417,234,panel,19);txt(551,170,"EXIF",26,accent,1);
    stroke(548,188,887,188,line,2);
    for(int i=0;i<2;i++){
      int y=244+i*60;txt(551,y,i?"GPSLongitude":"GPSLatitude",24,gray,1);
      txt(838,y,st<2?"•••":"—",27,st<2?red:gold);
    }
    if(st<2)pin(st?838:370,st?205:257,t,red);else check(865,151);
  }
  cairo_restore(c);
}
void caption(const string &s) {
  string a,b;
  int font=34;double best=1e6;
  for(;font>=21;font--){
    for(size_t i=0;i<s.size();i++)if(s[i]==' '){
      double w=max(measure(s.substr(0,i),font),measure(s.substr(i+1),font));
      if(w<best){a=s.substr(0,i);b=s.substr(i+1);best=w;}
    }
    if(best<944)break;
  }
  if(best>944)exit(2);
  txt(500,452,a,font);txt(500,498,b,font);
}
int main(int argc,char **argv) {
  if(argc!=3)return 1;
  int id=stoi(argv[1]),lang=stoi(argv[2]);string s[5];
  for(auto &v:s)if(!getline(cin,v))return 1;
  auto surface=cairo_image_surface_create(CAIRO_FORMAT_ARGB32,1000,562);c=cairo_create(surface);
  cairo_set_line_cap(c,CAIRO_LINE_CAP_ROUND);cairo_set_line_join(c,CAIRO_LINE_JOIN_ROUND);
  const int fps=16;
  for(int frame=0;frame<28*fps;frame++) {
    int st=frame/(7*fps);double t=frame/double(fps)-7*st;
    rect(0,0,1000,562,bg);
    for(int x=20;x<1000;x+=32)for(int y=97;y<398;y+=32)dot(x,y,1.35,line,.6);
    txt(36,54,"CYBERLEARN  /  0"+to_string(id),23,accent,1);
    txt(963,54,s[0],29,white,-1);
    scene(id,st,lang,t);
    rect(0,398,1000,164,0x161513);caption(s[st+1]);
    for(int i=0;i<4;i++){
      int x=36+i*235;rect(x,532,221,6,line,3);
      rect(x,532,221*clamp((frame/double(fps))/7-i,0.,1.),6,accent,3);
    }
    cairo_surface_flush(surface);
    if(fwrite(cairo_image_surface_get_data(surface),4,1000*562,stdout)!=1000*562)return 1;
  }
  cairo_destroy(c);cairo_surface_destroy(surface);
}
