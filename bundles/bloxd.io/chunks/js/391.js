export const id = 391;
export const ids = [391];
export const modules = {
  65259: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      installImageBitmapTextureLoader: () => Bp
    });
    var Zp = gp(42187),
      Tp = gp(42398);
    (0, Tp.q)();
    var zp = gp(5979);

    function Op(pp, op) {
      if ("string" === typeof pp) {
        const gp = (0, zp.f)(pp);
        return gp ? new Blob([(0, zp.b)(gp.base64)], {
          type: gp.mimeType || op
        }) : null
      }
      return pp instanceof Blob ? pp : new Blob([pp], {
        type: op
      })
    }
    const Dp = function(pp, op, gp, Zp) {
      let zp, Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        ap = arguments.length > 5 ? arguments[5] : void 0,
        Bp = arguments.length > 6 ? arguments[6] : void 0;
      try {
        zp = Op(pp, Dp)
      } catch {
        zp = null
      }
      return zp ? (createImageBitmap(zp, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...ap
      }).then((pp => {
        op(pp)
      }), (() => {
        (0, Tp.l)(pp, op, gp, Zp, Dp, ap, Bp)
      })), null) : (0, Tp.l)(pp, op, gp, Zp, Dp, ap, Bp)
    };
    let ap = "idle";

    function Bp() {
      "idle" === ap && "function" === typeof createImageBitmap && (ap = "pending", async function() {
        const pp = document.createElement("canvas");
        pp.width = 1, pp.height = 2;
        const op = pp.getContext("2d");
        if (!op) throw new Error("2d context unavailable");
        op.fillStyle = "#f00", op.fillRect(0, 0, 1, 1), op.fillStyle = "#0f0", op.fillRect(0, 1, 1, 1);
        const gp = Op(pp.toDataURL(), "");
        if (!gp) throw new Error("toDataURL did not produce a base64 data URL");
        const Zp = await createImageBitmap(gp, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        op.drawImage(Zp, 0, 0);
        const Tp = op.getImageData(0, 0, 1, 1).data;
        return Tp[1] > Tp[0]
      }().catch((() => (ap = "idle", !1))).then((pp => {
        "pending" === ap && (ap = "concluded"), pp && (Zp.e.loadImage = Dp)
      })))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);