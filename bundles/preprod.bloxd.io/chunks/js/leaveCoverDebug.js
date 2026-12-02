export const id = 49;
export const ids = [49];
export const modules = {
  6100: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      LEAVE_POINTER_MARGIN_PX: () => IV,
      RECHECK_MS: () => fV,
      iframeHost: () => ZV,
      isNear: () => TV,
      leaveCoverLine: () => bV,
      overlaps: () => LV,
      resetLeaveCoverDebugForTest: () => eV,
      startLeaveCoverDebug: () => YV,
      startLeaveCoverProbe: () => sV,
      whereIs: () => cV
    });
    var tV = PV(6108),
      pV = PV(4265);
    const fV = 2e3,
      IV = 32,
      SV = 80,
      gV = ".EverythingMenuBannerDiv";

    function jV(VV) {
      const XV = VV.trim().replace(/[\s=]+/g, ".").slice(0, SV);
      return "" === XV ? "-" : XV
    }

    function ZV(VV, XV) {
      const PV = VV.getAttribute("src");
      if (null === PV || "" === PV.trim()) return "none";
      try {
        const VV = new URL(PV, XV);
        return "http:" === VV.protocol || "https:" === VV.protocol ? VV.hostname : VV.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function cV(VV, XV) {
      return null !== VV.closest(gV) ? "banner" : null !== XV && XV.contains(VV) ? "app" : "body"
    }

    function bV(VV, XV, PV, tV) {
      var pV, fV, IV, SV;
      if (null === VV || VV === XV || XV.contains(VV)) return null;
      const gV = null === (pV = VV.ownerDocument.defaultView) || void 0 === pV ? void 0 : pV.getComputedStyle(VV),
        bV = VV.getBoundingClientRect();
      return `leave covered ${[["trigger",tV],["where",cV(VV,PV)],["tag",VV.tagName.toLowerCase()],["id",jV(VV.id)],["class",jV(null!==(fV=VV.getAttribute("class"))&&void 0!==fV?fV:"")],["z",jV(null!==(IV=null===gV||void 0===gV?void 0:gV.zIndex)&&void 0!==IV?IV:"")],["position",jV(null!==(SV=null===gV||void 0===gV?void 0:gV.position)&&void 0!==SV?SV:"")],["size",`${Math.round(bV.width)}x${Math.round(bV.height)}`],["iframe","IFRAME"===VV.tagName?jV(ZV(VV,VV.ownerDocument.baseURI)):"-"]].map((VV=>{let[XV,PV]=VV;return`${XV}=${PV}`})).join(" ")}`
    }

    function kV(VV) {
      const XV = VV.getBoundingClientRect();
      return 0 === XV.width || 0 === XV.height ? null : {
        x: XV.left + XV.width / 2,
        y: XV.top + XV.height / 2
      }
    }

    function LV(VV, XV) {
      const PV = VV.getBoundingClientRect(),
        tV = XV.getBoundingClientRect();
      return Math.max(PV.left, tV.left) < Math.min(PV.right, tV.right) && Math.max(PV.top, tV.top) < Math.min(PV.bottom, tV.bottom)
    }

    function TV(VV, XV, PV, tV) {
      const pV = VV.getBoundingClientRect();
      return XV >= pV.left - tV && XV <= pV.right + tV && PV >= pV.top - tV && PV <= pV.bottom + tV
    }

    function wV(VV) {
      (0, pV.i)("leavecover", VV)
    }
    const nV = new Set;

    function eV() {
      nV.clear()
    }

    function sV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV;
      const PV = VV.ownerDocument,
        tV = PV.defaultView;
      if (null === tV) return () => {};
      const pV = (VV, PV) => {
          null === VV || nV.has(PV) || (nV.add(PV), XV(VV))
        },
        SV = XV => {
          const tV = VV.isConnected ? kV(VV) : null;
          if (null === tV) return;
          const fV = PV.elementFromPoint(tV.x, tV.y);
          if (null !== fV) {
            const tV = PV.getElementById("root");
            pV(bV(fV, VV, tV, XV), cV(fV, tV))
          }
        };
      let gV = null;
      const jV = VV => {
        gV = {
          x: VV.clientX,
          y: VV.clientY
        }
      };
      let ZV = null;
      const eV = () => {
          ZV = setTimeout((() => {
            ZV = null;
            const XV = PV.activeElement;
            if ("IFRAME" !== (null === XV || void 0 === XV ? void 0 : XV.tagName) || !VV.isConnected) return;
            const tV = kV(VV),
              fV = null !== tV && TV(XV, tV.x, tV.y, 0),
              SV = gV,
              jV = null !== SV && TV(VV, SV.x, SV.y, IV);
            if (LV(XV, VV) && (fV || jV)) {
              const tV = PV.getElementById("root");
              pV(bV(XV, VV, tV, "blurIframe"), cV(XV, tV))
            }
          }), 0)
        },
        sV = tV.requestAnimationFrame((() => {
          SV("open")
        })),
        YV = setTimeout((() => {
          SV("recheck")
        }), fV);
      return tV.addEventListener("pointermove", jV, {
        capture: !0,
        passive: !0
      }), tV.addEventListener("pointerdown", jV, {
        capture: !0,
        passive: !0
      }), tV.addEventListener("blur", eV), () => {
        tV.cancelAnimationFrame(sV), clearTimeout(YV), null !== ZV && clearTimeout(ZV), tV.removeEventListener("pointermove", jV, {
          capture: !0
        }), tV.removeEventListener("pointerdown", jV, {
          capture: !0
        }), tV.removeEventListener("blur", eV)
      }
    }

    function YV() {
      (0, tV.l)(sV)
    }
  },
  6108: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      h: () => fV,
      l: () => pV
    });
    let tV = null;

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }

    function IV(VV) {
      return "bloxd" === VV.site && !VV.isMobileApp && !VV.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);