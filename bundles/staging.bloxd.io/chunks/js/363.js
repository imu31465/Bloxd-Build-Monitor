export const id = 363;
export const ids = [363];
export const modules = {
  63866: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      installImageBitmapTextureLoader: () => gr
    });
    var mr = or(41261),
      xr = or(41459);
    (0, xr.p)();
    var Vr = or(5559);

    function Zr(rr, Wr) {
      if ("string" === typeof rr) {
        const or = (0, Vr.i)(rr);
        return or ? new Blob([(0, Vr.b)(or.base64)], {
          type: or.mimeType || Wr
        }) : null
      }
      return rr instanceof Blob ? rr : new Blob([rr], {
        type: Wr
      })
    }
    const dr = function(rr, Wr, or, mr) {
      let Vr, dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        Rr = arguments.length > 5 ? arguments[5] : void 0,
        gr = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Vr = Zr(rr, dr)
      } catch {
        Vr = null
      }
      return Vr ? (createImageBitmap(Vr, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...Rr
      }).then((rr => {
        Wr(rr)
      }), (() => {
        (0, xr.k)(rr, Wr, or, mr, dr, Rr, gr)
      })), null) : (0, xr.k)(rr, Wr, or, mr, dr, Rr, gr)
    };
    let Rr = "idle";

    function gr() {
      "idle" === Rr && "function" === typeof createImageBitmap && (Rr = "pending", async function() {
        const rr = document.createElement("canvas");
        rr.width = 1, rr.height = 2;
        const Wr = rr.getContext("2d");
        if (!Wr) throw new Error("2d context unavailable");
        Wr.fillStyle = "#f00", Wr.fillRect(0, 0, 1, 1), Wr.fillStyle = "#0f0", Wr.fillRect(0, 1, 1, 1);
        const or = Zr(rr.toDataURL(), "");
        if (!or) throw new Error("toDataURL did not produce a base64 data URL");
        const mr = await createImageBitmap(or, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Wr.drawImage(mr, 0, 0);
        const xr = Wr.getImageData(0, 0, 1, 1).data;
        return xr[1] > xr[0]
      }().catch((() => (Rr = "idle", !1))).then((rr => {
        "pending" === Rr && (Rr = "concluded"), rr && (mr.d.loadImage = dr)
      })))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);