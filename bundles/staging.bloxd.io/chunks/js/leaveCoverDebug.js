export const id = 49;
export const ids = [49];
export const modules = {
  5955: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      LEAVE_POINTER_MARGIN_PX: () => Cr,
      RECHECK_MS: () => Kr,
      iframeHost: () => Rr,
      isNear: () => ar,
      leaveCoverLine: () => yr,
      overlaps: () => Br,
      resetLeaveCoverDebugForTest: () => vr,
      startLeaveCoverDebug: () => xr,
      startLeaveCoverProbe: () => wr,
      whereIs: () => Nr
    });
    var pr = tr(5963),
      sr = tr(4217);
    const Kr = 2e3,
      Cr = 32,
      br = 80,
      kr = ".EverythingMenuBannerDiv";

    function Sr(rr) {
      const Lr = rr.trim().replace(/[\s=]+/g, ".").slice(0, br);
      return "" === Lr ? "-" : Lr
    }

    function Rr(rr, Lr) {
      const tr = rr.getAttribute("src");
      if (null === tr || "" === tr.trim()) return "none";
      try {
        const rr = new URL(tr, Lr);
        return "http:" === rr.protocol || "https:" === rr.protocol ? rr.hostname : rr.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Nr(rr, Lr) {
      return null !== rr.closest(kr) ? "banner" : null !== Lr && Lr.contains(rr) ? "app" : "body"
    }

    function yr(rr, Lr, tr, pr) {
      var sr, Kr, Cr, br;
      if (null === rr || rr === Lr || Lr.contains(rr)) return null;
      const kr = null === (sr = rr.ownerDocument.defaultView) || void 0 === sr ? void 0 : sr.getComputedStyle(rr),
        yr = rr.getBoundingClientRect();
      return `leave covered ${[["trigger",pr],["where",Nr(rr,tr)],["tag",rr.tagName.toLowerCase()],["id",Sr(rr.id)],["class",Sr(null!==(Kr=rr.getAttribute("class"))&&void 0!==Kr?Kr:"")],["z",Sr(null!==(Cr=null===kr||void 0===kr?void 0:kr.zIndex)&&void 0!==Cr?Cr:"")],["position",Sr(null!==(br=null===kr||void 0===kr?void 0:kr.position)&&void 0!==br?br:"")],["size",`${Math.round(yr.width)}x${Math.round(yr.height)}`],["iframe","IFRAME"===rr.tagName?Sr(Rr(rr,rr.ownerDocument.baseURI)):"-"]].map((rr=>{let[Lr,tr]=rr;return`${Lr}=${tr}`})).join(" ")}`
    }

    function qr(rr) {
      const Lr = rr.getBoundingClientRect();
      return 0 === Lr.width || 0 === Lr.height ? null : {
        x: Lr.left + Lr.width / 2,
        y: Lr.top + Lr.height / 2
      }
    }

    function Br(rr, Lr) {
      const tr = rr.getBoundingClientRect(),
        pr = Lr.getBoundingClientRect();
      return Math.max(tr.left, pr.left) < Math.min(tr.right, pr.right) && Math.max(tr.top, pr.top) < Math.min(tr.bottom, pr.bottom)
    }

    function ar(rr, Lr, tr, pr) {
      const sr = rr.getBoundingClientRect();
      return Lr >= sr.left - pr && Lr <= sr.right + pr && tr >= sr.top - pr && tr <= sr.bottom + pr
    }

    function er(rr) {
      (0, sr.o)("leavecover", rr)
    }
    const Zr = new Set;

    function vr() {
      Zr.clear()
    }

    function wr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : er;
      const tr = rr.ownerDocument,
        pr = tr.defaultView;
      if (null === pr) return () => {};
      const sr = (rr, tr) => {
          null === rr || Zr.has(tr) || (Zr.add(tr), Lr(rr))
        },
        br = Lr => {
          const pr = rr.isConnected ? qr(rr) : null;
          if (null === pr) return;
          const Kr = tr.elementFromPoint(pr.x, pr.y);
          if (null !== Kr) {
            const pr = tr.getElementById("root");
            sr(yr(Kr, rr, pr, Lr), Nr(Kr, pr))
          }
        };
      let kr = null;
      const Sr = rr => {
        kr = {
          x: rr.clientX,
          y: rr.clientY
        }
      };
      let Rr = null;
      const vr = () => {
          Rr = setTimeout((() => {
            Rr = null;
            const Lr = tr.activeElement;
            if ("IFRAME" !== (null === Lr || void 0 === Lr ? void 0 : Lr.tagName) || !rr.isConnected) return;
            const pr = qr(rr),
              Kr = null !== pr && ar(Lr, pr.x, pr.y, 0),
              br = kr,
              Sr = null !== br && ar(rr, br.x, br.y, Cr);
            if (Br(Lr, rr) && (Kr || Sr)) {
              const pr = tr.getElementById("root");
              sr(yr(Lr, rr, pr, "blurIframe"), Nr(Lr, pr))
            }
          }), 0)
        },
        wr = pr.requestAnimationFrame((() => {
          br("open")
        })),
        xr = setTimeout((() => {
          br("recheck")
        }), Kr);
      return pr.addEventListener("pointermove", Sr, {
        capture: !0,
        passive: !0
      }), pr.addEventListener("pointerdown", Sr, {
        capture: !0,
        passive: !0
      }), pr.addEventListener("blur", vr), () => {
        pr.cancelAnimationFrame(wr), clearTimeout(xr), null !== Rr && clearTimeout(Rr), pr.removeEventListener("pointermove", Sr, {
          capture: !0
        }), pr.removeEventListener("pointerdown", Sr, {
          capture: !0
        }), pr.removeEventListener("blur", vr)
      }
    }

    function xr() {
      (0, pr.m)(wr)
    }
  },
  5963: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => Kr,
      m: () => sr
    });
    let pr = null;

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }

    function Cr(rr) {
      return "bloxd" === rr.site && !rr.isMobileApp && !rr.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);