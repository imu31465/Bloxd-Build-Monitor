export const id = 638;
export const ids = [638];
export const modules = {
  54919: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      installImageBitmapTextureLoader: () => Sr
    });
    var pr = tr(42664),
      sr = tr(54925),
      Kr = tr(4766);

    function Cr(rr, Lr) {
      if ("string" === typeof rr) {
        const tr = (0, Kr.o)(rr);
        return tr ? new Blob([(0, Kr.e)(tr.base64)], {
          type: tr.mimeType || Lr
        }) : null
      }
      return rr instanceof Blob ? rr : new Blob([rr], {
        type: Lr
      })
    }
    const br = function(rr, Lr, tr, pr) {
      let Kr, br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        kr = arguments.length > 5 ? arguments[5] : void 0,
        Sr = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Kr = Cr(rr, br)
      } catch {
        Kr = null
      }
      return Kr ? (createImageBitmap(Kr, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...kr
      }).then((rr => {
        Lr(rr)
      }), (() => {
        (0, sr.g)(rr, Lr, tr, pr, br, kr, Sr)
      })), null) : (0, sr.g)(rr, Lr, tr, pr, br, kr, Sr)
    };
    let kr = "idle";

    function Sr() {
      "idle" === kr && "function" === typeof createImageBitmap && (kr = "pending", async function() {
        const rr = document.createElement("canvas");
        rr.width = 1, rr.height = 2;
        const Lr = rr.getContext("2d");
        if (!Lr) throw new Error("2d context unavailable");
        Lr.fillStyle = "#f00", Lr.fillRect(0, 0, 1, 1), Lr.fillStyle = "#0f0", Lr.fillRect(0, 1, 1, 1);
        const tr = Cr(rr.toDataURL(), "");
        if (!tr) throw new Error("toDataURL did not produce a base64 data URL");
        const pr = await createImageBitmap(tr, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Lr.drawImage(pr, 0, 0);
        const sr = Lr.getImageData(0, 0, 1, 1).data;
        return sr[1] > sr[0]
      }().catch((() => (kr = "idle", !1))).then((rr => {
        "pending" === kr && (kr = "concluded"), rr && (pr.c.loadImage = br)
      })))
    }
  },
  54925: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.k,
      g: () => pr.u
    });
    var pr = tr(42811);
    (0, pr.B)()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);