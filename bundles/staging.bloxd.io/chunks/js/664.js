export const id = 664;
export const ids = [664];
export const modules = {
  57264: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      installImageBitmapTextureLoader: () => mb
    });
    var Yb = Qb(44060),
      Vb = Qb(57268),
      Hb = Qb(5281);

    function Sb(bb, Lb) {
      if ("string" === typeof bb) {
        const Qb = (0, Hb.h)(bb);
        return Qb ? new Blob([(0, Hb.b)(Qb.base64)], {
          type: Qb.mimeType || Lb
        }) : null
      }
      return bb instanceof Blob ? bb : new Blob([bb], {
        type: Lb
      })
    }
    const rb = function(bb, Lb, Qb, Yb) {
      let Hb, rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        fb = arguments.length > 5 ? arguments[5] : void 0,
        mb = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Hb = Sb(bb, rb)
      } catch {
        Hb = null
      }
      return Hb ? (createImageBitmap(Hb, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...fb
      }).then((bb => {
        Lb(bb)
      }), (() => {
        (0, Vb.e)(bb, Lb, Qb, Yb, rb, fb, mb)
      })), null) : (0, Vb.e)(bb, Lb, Qb, Yb, rb, fb, mb)
    };
    let fb = "idle";

    function mb() {
      "idle" === fb && "function" === typeof createImageBitmap && (fb = "pending", async function() {
        const bb = document.createElement("canvas");
        bb.width = 1, bb.height = 2;
        const Lb = bb.getContext("2d");
        if (!Lb) throw new Error("2d context unavailable");
        Lb.fillStyle = "#f00", Lb.fillRect(0, 0, 1, 1), Lb.fillStyle = "#0f0", Lb.fillRect(0, 1, 1, 1);
        const Qb = Sb(bb.toDataURL(), "");
        if (!Qb) throw new Error("toDataURL did not produce a base64 data URL");
        const Yb = await createImageBitmap(Qb, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Lb.drawImage(Yb, 0, 0);
        const Vb = Lb.getImageData(0, 0, 1, 1).data;
        return Vb[1] > Vb[0]
      }().catch((() => (fb = "idle", !1))).then((bb => {
        "pending" === fb && (fb = "concluded"), bb && (Yb.e.loadImage = rb)
      })))
    }
  },
  57268: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.f,
      e: () => Yb.n
    });
    var Yb = Qb(44226);
    (0, Yb.p)()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);