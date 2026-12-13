// Seven-second portrait loops. Project light and weather onto stationary paint.
// Coordinates of the sea, fabric, faces and metal are relative to each sheet.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <random>
#include <vector>

using namespace std;
using Byte = unsigned char;
constexpr int W = 896, frames = 7 * 24;
constexpr float tau = 6.28318530718f;
int H;
vector<Byte> canvas;

float sq(float x) { return x * x; }
float bell(float x, float y, float w, float h) {
    return expf(-sq(x / w) - sq(y / h));
}
float cycle(float t) { return t - floorf(t); }
Byte cap(float v) { return Byte(clamp(v, 0.f, 255.f)); }

struct Colour { float r, g, b; };
constexpr Colour amber{1, .52f, .22f}, ice{.68f, .86f, 1}, ivory{1, .89f, .71f};

void add(int pixel, float light, Colour c) {
    auto p = canvas.data() + 3 * pixel;
    p[0] = cap(p[0] + c.r * light + .5f);
    p[1] = cap(p[1] + c.g * light + .5f);
    p[2] = cap(p[2] + c.b * light + .5f);
}

void point(float x, float y, float w, float h, float power, Colour c) {
    for (int j = max(0, int(y - 2*h)); j < min(H, int(y + 2*h + 1)); ++j)
        for (int i = max(0, int(x - 2*w)); i < min(W, int(x + 2*w + 1)); ++i)
            add(j*W + i, power * bell(i-x, j-y, w, h), c);
}

void shower(float t) {
    mt19937 gen(150);
    auto rnd = [&]() { return float(gen() >> 8) / 16777216.f; };
    for (int n = 0; n < 790; n++) {
        float depth = 1 / (1 + 3.8f * rnd());
        float u = cycle(rnd() + t * roundf(11 * depth));
        float y = -75 + (H+100)*u, x = rnd()*(W+400) - 370*u;
        float visibility = 1 - .98f*bell(x/W-.6f, y/H-.34f, .29f, .21f);
        float strength = (18 + 50*rnd())*visibility*(.42f+.58f*depth);
        float width = .45f+depth*depth, length = 61*depth;
        for (int j = max(0, int(y)); j < min(H, int(y+length)); ++j) {
            float mid = x - (j-y)*.31f;
            float a = strength * sinf(tau*.5f*(j-y)/length);
            for (int i = max(0,int(mid-3)); i < min(W,int(mid+4)); ++i)
                add(j*W+i, a*expf(-sq((i-mid)/width)), ice);
        }
    }
}

void drift(char id, float t) {
    mt19937 gen(229 + id);
    auto rnd = [&]() { return float(gen() >> 8) / 16777216.f; };
    bool fire = id=='N' || id=='E' || id=='S';
    int count = id=='S' ? 66 : id=='K' ? 110 : 220;
    for (int n = 0; n < count; ++n) {
        float p = 1 / (.58f + 2.7f*rnd()), phase = rnd()*tau;
        float u = cycle(rnd() + t*(1 + int(2*rnd())));
        float x = rnd()*(W+320)-240, y = rnd()*(H+180)+40;
        if (id=='N' && n<100) { x = rnd()*W*.33f; y = H+10; }
        x += p*((fire ? 172 : 357)*u + 21*sinf(9*u+phase));
        y -= p*((fire ? 470 : 132)*u + 25*sinf(6*u+phase));
        if (x<0 || x>=W || y<0 || y>=H) continue;
        float avoid = sq(1-bell(x/W-.5f,y/H-.33f,.34f,.23f));
        float blur = p>1.3f ? 2.8f : 1;
        float w = (.65f+1.5f*rnd())*p*blur;
        float a = 230*avoid*sq(sinf(tau*.5f*u))*(.6f+.4f*cosf(phase+u*14))/blur;
        point(x,y,w,w*1.25f,a,fire ? (id=='N'? ivory:amber) : ivory);
        point(x,y,w*4,w*4,.14f*a,fire ? amber : ice);
    }
}

struct Mask { float sky, rim, reflection, mist; };

int main(int argc, char **argv) {
    if (argc != 3) return 1;
    char id = argv[1][0];
    H = atoi(argv[2]);
    if (H!=1120 && H!=1226) return 1;
    int size = W*H;
    vector<Byte> art(size*3);
    if (fread(art.data(),1,art.size(),stdin) != art.size()) return 1;
    canvas.resize(art.size());
    vector<Mask> mask(size);
    for (int i=0; i<size; ++i) {
        float x = float(i%W)/W, y = float(i/W)/H;
        float paint = (art[3*i]+art[3*i+1])/510.f;
        auto at = [=](float px,float py,float w,float h){return bell(x-px,y-py,w,h);};
        auto &m = mask[i];
        m.sky = at(.09,.17,.29,.44);
        m.rim = paint*at(.35,.23,.47,.29);
        if (id=='S') {
            m.sky += .45f*at(.89,.22,.21,.33);
            m.mist = at(.085,.44,.14,.037);
        } else if (id=='N') {
            // Flame sits just below the composition. Light follows the steel and linen.
            m.rim = paint*(at(.24,.57,.34,.36)+.41f*at(.45,.84,.59,.22));
            m.reflection = at(.16,.55,.13,.025)*paint;
        } else if (id=='C') {
            m.reflection = at(.658,.712,.026,.016);
            m.mist = at(.092,.497,.13,.032);
        } else if (id=='E') {
            m.sky = at(.91,.17,.18,.31);
            m.reflection = at(.727,.56,.054,.037)*paint;
        } else {
            m.reflection = at(.105,.68,.13,.053)*paint;
            m.mist = at(.088,.514,.17,.063);
        }
    }
    for (int frame=0; frame<frames; ++frame) {
        float t = float(frame)/frames, f = tau*t;
        float light = .64f*sinf(f-.63f) + .32f*sinf(2*f+.6f);
        float flash = .52f*expf(-sq((t-.302f)*51)) + expf(-sq((t-.352f)*21))
                      + .65f*expf(-sq((t-.78f)*14));
        float flicker = .45f+.19f*sinf(5*f)+.17f*sinf(8*f+.5f)+.10f*cosf(13*f);
        float sky = id=='S' ? 8*light+56*flash : 22*light;
        float rim = id=='N' ? 49*flicker : id=='S' ? 27*flash : 19*light;
        float glint = id=='N' ? 58*flicker : 72*powf(.5f+.5f*cosf(2*f+.95f),10);
        Colour colour = id=='E'||id=='N' ? amber : ice;
        for (int i=0; i<size; ++i) {
            auto m = mask[i];
            float a = m.sky*sky + m.rim*rim, b = m.reflection*glint;
            canvas[3*i] = cap(art[3*i]+.5f+colour.r*a+b);
            canvas[3*i+1] = cap(art[3*i+1]+.5f+colour.g*a+.90f*b);
            canvas[3*i+2] = cap(art[3*i+2]+.5f+colour.b*a+.72f*b);
            if (m.mist>.01f) {
                float x=i%W, y=i/W;
                float wave = .59f*cosf(.037f*x-2*f+1.2f*sinf(.079f*y+f))
                           + .41f*sinf(.069f*x-3*f+.14f*y);
                float ripple = id=='C' ? 85*powf(max(0.f,sinf(.67f*y+wave*3+f)),10) : 0;
                add(i,m.mist*(9+22*wave+ripple),ice);
            }
        }
        if (id=='S') shower(t);
        if (id=='C'||id=='E') {
            float x = W*(id=='C'?.648f:.716f), y = H*(id=='C'?.704f:.547f);
            point(x,y,1.3f,9,glint*2,ivory);
            point(x,y,11,1.5f,glint*2,ivory);
        }
        drift(id,t);
        if (fwrite(canvas.data(),1,canvas.size(),stdout)!=canvas.size()) return 2;
    }
}
