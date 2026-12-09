export const id = 670;
export const ids = [670];
export const modules = {
  57806: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      installImageBitmapTextureLoader: () => et
    });
    var Lt = ht(44714),
      Rt = ht(57815),
      At = ht(5600);

    function bt(tt, pt) {
      if ("string" === typeof tt) {
        const ht = (0, At.m)(tt);
        return ht ? new Blob([(0, At.e)(ht.base64)], {
          type: ht.mimeType || pt
        }) : null
      }
      return tt instanceof Blob ? tt : new Blob([tt], {
        type: pt
      })
    }
    const Ut = function(tt, pt, ht, Lt) {
      let At, Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        Gt = arguments.length > 5 ? arguments[5] : void 0,
        et = arguments.length > 6 ? arguments[6] : void 0;
      try {
        At = bt(tt, Ut)
      } catch {
        At = null
      }
      return At ? (createImageBitmap(At, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...Gt
      }).then((tt => {
        pt(tt)
      }), (() => {
        (0, Rt.c)(tt, pt, ht, Lt, Ut, Gt, et)
      })), null) : (0, Rt.c)(tt, pt, ht, Lt, Ut, Gt, et)
    };
    let Gt = "idle";

    function et() {
      "idle" === Gt && "function" === typeof createImageBitmap && (Gt = "pending", async function() {
        const tt = document.createElement("canvas");
        tt.width = 1, tt.height = 2;
        const pt = tt.getContext("2d");
        if (!pt) throw new Error("2d context unavailable");
        pt.fillStyle = "#f00", pt.fillRect(0, 0, 1, 1), pt.fillStyle = "#0f0", pt.fillRect(0, 1, 1, 1);
        const ht = bt(tt.toDataURL(), "");
        if (!ht) throw new Error("toDataURL did not produce a base64 data URL");
        const Lt = await createImageBitmap(ht, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        pt.drawImage(Lt, 0, 0);
        const Rt = pt.getImageData(0, 0, 1, 1).data;
        return Rt[1] > Rt[0]
      }().catch((() => (Gt = "idle", !1))).then((tt => {
        "pending" === Gt && (Gt = "concluded"), tt && (Lt.c.loadImage = Ut)
      })))
    }
  },
  57815: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt.l,
      c: () => Lt.t
    });
    var Lt = ht(44872);
    (0, Lt.z)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);