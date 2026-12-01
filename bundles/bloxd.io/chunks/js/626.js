export const id = 626;
export const ids = [626];
export const modules = {
  54991: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      installImageBitmapTextureLoader: () => Sx
    });
    var rx = Ox(42590),
      Kx = Ox(54995),
      hx = Ox(4718);

    function cx(xx, Hx) {
      if ("string" === typeof xx) {
        const Ox = (0, hx.g)(xx);
        return Ox ? new Blob([(0, hx.c)(Ox.base64)], {
          type: Ox.mimeType || Hx
        }) : null
      }
      return xx instanceof Blob ? xx : new Blob([xx], {
        type: Hx
      })
    }
    const Jx = function(xx, Hx, Ox, rx) {
      let hx, Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        tx = arguments.length > 5 ? arguments[5] : void 0,
        Sx = arguments.length > 6 ? arguments[6] : void 0;
      try {
        hx = cx(xx, Jx)
      } catch {
        hx = null
      }
      return hx ? (createImageBitmap(hx, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...tx
      }).then((xx => {
        Hx(xx)
      }), (() => {
        (0, Kx.g)(xx, Hx, Ox, rx, Jx, tx, Sx)
      })), null) : (0, Kx.g)(xx, Hx, Ox, rx, Jx, tx, Sx)
    };
    let tx = "idle";

    function Sx() {
      "idle" === tx && "function" === typeof createImageBitmap && (tx = "pending", async function() {
        const xx = document.createElement("canvas");
        xx.width = 1, xx.height = 2;
        const Hx = xx.getContext("2d");
        if (!Hx) throw new Error("2d context unavailable");
        Hx.fillStyle = "#f00", Hx.fillRect(0, 0, 1, 1), Hx.fillStyle = "#0f0", Hx.fillRect(0, 1, 1, 1);
        const Ox = cx(xx.toDataURL(), "");
        if (!Ox) throw new Error("toDataURL did not produce a base64 data URL");
        const rx = await createImageBitmap(Ox, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Hx.drawImage(rx, 0, 0);
        const Kx = Hx.getImageData(0, 0, 1, 1).data;
        return Kx[1] > Kx[0]
      }().catch((() => (tx = "idle", !1))).then((xx => {
        "pending" === tx && (tx = "concluded"), xx && (rx.e.loadImage = Jx)
      })))
    }
  },
  54995: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.h,
      g: () => rx.p
    });
    var rx = Ox(42780);
    (0, rx.u)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);