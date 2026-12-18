export const id = 56;
export const ids = [56];
export const modules = {
  7677: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      HOTBAR_SELECTOR: () => je,
      POINTER_MARGIN_PX: () => Se,
      RECHECK_MS: () => Fe,
      iframeHost: () => ze,
      isNear: () => pe,
      leaveCoverLine: () => De,
      overlaps: () => ve,
      resetLeaveCoverDebugForTest: () => Ue,
      startLeaveCoverDebug: () => Ee,
      startLeaveCoverProbe: () => we,
      whereIs: () => ke
    });
    var Me = Ne(7682),
      qe = Ne(1723),
      ye = Ne(7684),
      Ye = Ne(2380);
    const te = 80;

    function le(ee) {
      const Pe = ee.trim().replace(/[\s=]+/g, ".").slice(0, te);
      return "" === Pe ? "-" : Pe
    }

    function se(ee) {
      const Pe = Number.parseFloat(ee.opacity);
      return Number.isNaN(Pe) ? 1 : Pe
    }

    function Qe(ee, Pe) {
      return String(Number(ee.toFixed(Pe)))
    }
    const xe = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Re(ee, Pe) {
      const Ne = Pe.getComputedStyle(ee);
      let Me = se(Ne);
      for (let qe = ee.parentElement; null !== qe; qe = qe.parentElement) Me *= se(Pe.getComputedStyle(qe));
      return {
        opacity: `${le(Ne.opacity)}/${Qe(Me,2)}`,
        visibility: le(Ne.visibility),
        display: le(Ne.display)
      }
    }

    function Le(ee) {
      const Pe = ee.getBoundingClientRect();
      return `${Math.round(Pe.width)}x${Math.round(Pe.height)}`
    }

    function me() {
      if ((0, Ye.h)()) return "showing";
      const ee = (0, Ye.d)();
      return null === ee ? "-" : ue(ee.endedAt)
    }

    function he() {
      const ee = (0, Ye.w)();
      return null === ee ? "-" : Qe(ee / 1e3, 1)
    }

    function ue(ee) {
      return Qe(Math.max(0, performance.now() - ee) / 1e3, 1)
    }

    function He() {
      const {
        waiting: ee,
        newest: Pe
      } = (0, ye.e)();
      if (ee) return "waiting";
      if (null === Pe || null === Pe.opened) return "-";
      const Ne = `${Pe.opened.why}.${ue(Pe.opened.at)}`;
      return null === Pe.shown ? Ne : `${Ne}>${Pe.shown.why}.${ue(Pe.shown.at)}`
    }
    const Xe = 3;

    function de() {
      const ee = (0, ye.h)();
      if (null === ee) return "-";
      if (0 === ee.length) return "none";
      const Pe = ee.slice(0, Xe).map((ee => `${ee.width}x${ee.height}.${ee.state}.${Qe(ee.playedS,1)}`)),
        Ne = ee.length - Pe.length;
      return Pe.join("+") + (Ne > 0 ? `+${Ne}more` : "")
    }

    function Ve(ee) {
      const Pe = ee.getElementById(ye.g),
        Ne = ee.defaultView;
      if (null === Pe || null === Ne) return "-";
      const Me = Re(Pe, Ne),
        qe = le(Ne.getComputedStyle(Pe).pointerEvents || "auto"),
        Ye = Pe.hasAttribute(ye.l) ? ".waiting" : "";
      return `${Le(Pe)}.${Me.display}.${Me.visibility}.${Me.opacity}.${qe}${Ye}`
    }
    const Fe = 2e3,
      Se = 32,
      Ze = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      je = ".HotBarContainer",
      Ke = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function ze(ee, Pe) {
      const Ne = ee.getAttribute("src");
      if (null === Ne || "" === Ne.trim()) return "none";
      try {
        const ee = new URL(Ne, Pe);
        return "http:" === ee.protocol || "https:" === ee.protocol ? ee.hostname : ee.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function We(ee) {
      const Pe = ee.closest(`#${ye.g}`);
      return null === Pe ? "no" : Pe === ee ? "self" : "inside"
    }

    function ke(ee, Pe) {
      return null !== ee.closest(Ze) ? "banner" : null !== Pe && Pe.contains(ee) ? "app" : "body"
    }

    function De(ee, Pe, Ne, Me, qe) {
      var ye, Ye, te;
      if (null === ee || function(ee, Pe, Ne) {
          return ee === Pe || Pe.contains(ee) || "hotbar" === Ne && null !== ee.closest(Ke)
        }(ee, Pe, qe)) return null;
      const se = ee.ownerDocument.defaultView,
        Qe = null === se || void 0 === se ? void 0 : se.getComputedStyle(ee),
        ue = null === se ? xe : Re(ee, se),
        Xe = "IFRAME" === ee.tagName ? ee : ee.contains(Pe) ? null : ee.querySelector("iframe"),
        Fe = null === Xe || null === se ? xe : Re(Xe, se);
      var Se;
      return `${qe} covered ${[["trigger",Me],["where",ke(ee,Ne)],["tag",ee.tagName.toLowerCase()],["id",le(ee.id)],["class",le(null!==(ye=ee.getAttribute("class"))&&void 0!==ye?ye:"")],["z",le(null!==(Ye=null===Qe||void 0===Qe?void 0:Qe.zIndex)&&void 0!==Ye?Ye:"")],["position",le(null!==(te=null===Qe||void 0===Qe?void 0:Qe.position)&&void 0!==te?te:"")],["size",Le(ee)],["iframe",null===Xe?"-":le(ze(Xe,ee.ownerDocument.baseURI))],["preroll",We(ee)],["opacity",ue.opacity],["visibility",ue.visibility],["display",ue.display],["frameSize",null===Xe?"-":Le(Xe)],["frameOpacity",Fe.opacity],["frameVisibility",Fe.visibility],["frameDisplay",Fe.display],...(Se=ee.ownerDocument,[["adEndedAgo",me()],["adRequestedAgo",he()],["gate",He()],["adVideo",de()],["prerollLayer",Ve(Se)]])].map((ee=>{let[Pe,Ne]=ee;return`${Pe}=${Ne}`})).join(" ")}`
    }

    function Je(ee) {
      const Pe = ee.getBoundingClientRect();
      return 0 === Pe.width || 0 === Pe.height ? null : {
        x: Pe.left + Pe.width / 2,
        y: Pe.top + Pe.height / 2
      }
    }

    function ve(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = Pe.getBoundingClientRect();
      return Math.max(Ne.left, Me.left) < Math.min(Ne.right, Me.right) && Math.max(Ne.top, Me.top) < Math.min(Ne.bottom, Me.bottom)
    }

    function pe(ee, Pe, Ne, Me) {
      const qe = ee.getBoundingClientRect();
      return Pe >= qe.left - Me && Pe <= qe.right + Me && Ne >= qe.top - Me && Ne <= qe.bottom + Me
    }

    function Ae(ee) {
      (0, qe.l)("leavecover", ee)
    }
    const ne = new Set;

    function Ue() {
      ne.clear()
    }

    function we(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ae;
      const Me = ee.ownerDocument,
        qe = Me.defaultView;
      if (null === qe) return () => {};
      const ye = (ee, Pe, qe, ye) => {
          if (null === ee) return;
          const Ye = Me.getElementById("root"),
            te = `${ye}.${ke(ee,Ye)}`,
            le = De(ee, Pe, Ye, qe, ye);
          null === le || ne.has(te) || (ne.add(te), Ne(le))
        },
        Ye = Ne => {
          const qe = ee.isConnected ? Je(ee) : null;
          null !== qe && ye(Me.elementFromPoint(qe.x, qe.y), ee, Ne, Pe)
        };
      let te = null;
      const le = ee => {
          te = {
            x: ee.clientX,
            y: ee.clientY
          }
        },
        se = "inventory" === Pe || "chest" === Pe,
        Qe = (ee, Pe, Ne) => {
          const Me = Je(Pe),
            qe = null !== Me && pe(ee, Me.x, Me.y, 0),
            Ye = te,
            le = null !== Ye && pe(Pe, Ye.x, Ye.y, Se);
          ve(ee, Pe) && (qe || le) && ye(ee, Pe, "blurIframe", Ne)
        };
      let xe = null;
      const Re = () => {
          xe = setTimeout((() => {
            xe = null;
            const Ne = Me.activeElement;
            if ("IFRAME" !== (null === Ne || void 0 === Ne ? void 0 : Ne.tagName) || !ee.isConnected) return;
            Qe(Ne, ee, Pe);
            const qe = se ? Me.querySelector(je) : null;
            null !== qe && Qe(Ne, qe, "hotbar")
          }), 0)
        },
        Le = qe.requestAnimationFrame((() => {
          Ye("open")
        })),
        me = setTimeout((() => {
          Ye("recheck")
        }), Fe),
        he = se ? ee => {
          le(ee);
          const Pe = Me.querySelector(je);
          null !== Pe && pe(Pe, ee.clientX, ee.clientY, 0) && ye(Me.elementFromPoint(ee.clientX, ee.clientY), Pe, "pointerup" === ee.type ? "pointerup" : "pointerdown", "hotbar")
        } : le;
      return qe.addEventListener("pointermove", le, {
        capture: !0,
        passive: !0
      }), qe.addEventListener("pointerdown", he, {
        capture: !0,
        passive: !0
      }), qe.addEventListener("pointerup", he, {
        capture: !0,
        passive: !0
      }), qe.addEventListener("blur", Re), () => {
        qe.cancelAnimationFrame(Le), clearTimeout(me), null !== xe && clearTimeout(xe), qe.removeEventListener("pointermove", le, {
          capture: !0
        }), qe.removeEventListener("pointerdown", he, {
          capture: !0
        }), qe.removeEventListener("pointerup", he, {
          capture: !0
        }), qe.removeEventListener("blur", Re)
      }
    }

    function Ee() {
      (0, Me.f)(((ee, Pe) => we(ee, Pe)))
    }
  },
  7682: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      f: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye() {
      return Me
    }
  },
  7684: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => de,
      e: () => xe,
      g: () => qe,
      h: () => Re,
      l: () => ye,
      o: () => ue
    });
    var Me = Ne(7688);
    const qe = "preroll",
      ye = "data-preroll-waiting",
      Ye = 1e4,
      te = /click the play icon/i,
      le = 200;
    let se = 0,
      Qe = null;

    function xe() {
      return {
        waiting: se > 0,
        newest: Qe
      }
    }

    function Re() {
      const ee = document.getElementById(qe);
      return null === ee ? null : Le(ee).filter(me).map((ee => ({
        width: ee.clientWidth,
        height: ee.clientHeight,
        state: ee.ended ? "ended" : he(ee) ? "playing" : "paused",
        playedS: ee.currentTime
      })))
    }

    function Le(ee) {
      const Pe = [...ee.querySelectorAll("video")];
      for (const Ne of ee.querySelectorAll("iframe")) {
        let ee = null;
        try {
          ee = Ne.contentDocument
        } catch {}
        null !== ee && Pe.push(...Le(ee))
      }
      return Pe
    }

    function me(ee) {
      return ee.clientWidth > 1 && ee.clientHeight > 1
    }

    function he(ee) {
      return !ee.paused && ee.currentTime > 0
    }
    const ue = 6e4,
      He = 1e3,
      Xe = 5e3;

    function de(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ue;
      const xe = document.getElementById(qe);
      if (null === xe) return ee(!0), () => {};
      const Re = {
        opened: null,
        shown: null
      };
      Qe = Re;
      let de = !1;
      const Ve = ee => {
        de || (de = !0, Re.opened = {
          why: ee,
          at: performance.now()
        }, clearTimeout(oe), se--, 0 === se && xe.removeAttribute(ye))
      };
      let Fe = !1;
      const Se = Pe => {
          if (Fe) return;
          Fe = !0, clearInterval(pe), clearTimeout(ge), ve.disconnect(), Ke.clear();
          for (const ee of Ue) ee.removeEventListener("resize", ne);
          window.removeEventListener("orientationchange", ne), ke.abort();
          const Ne = de;
          Ve(Pe), "ended" !== Pe && (Ne && (Re.shown = {
            why: Pe,
            at: performance.now()
          }), ee(!0))
        },
        Ze = new WeakSet,
        je = new WeakSet,
        Ke = new Set,
        ze = ee => {
          ve.observe(ee, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        We = new WeakSet,
        ke = new AbortController,
        De = ee => {
          if (Fe) return;
          We.has(ee) || (We.add(ee), ee.addEventListener("load", (() => {
            De(ee)
          }), {
            signal: ke.signal
          }));
          let Pe = null;
          try {
            Pe = ee.contentDocument
          } catch {}
          if (null !== Pe && !Ke.has(Pe)) {
            Ke.add(Pe), ze(Pe);
            for (const ee of Pe.querySelectorAll("iframe")) De(ee)
          }
        },
        Je = ee => {
          let Pe = !1;
          for (const qe of ee) {
            var Ne;
            "characterData" === qe.type && te.test(null !== (Ne = qe.target.textContent) && void 0 !== Ne ? Ne : "") && (Pe = !0), "attributes" === qe.type && (null === qe.oldValue || qe.target.hasAttribute("autoplay") || Ze.add(qe.target));
            for (const ee of qe.addedNodes) {
              var Me;
              if (te.test(null !== (Me = ee.textContent) && void 0 !== Me ? Me : "") && (Pe = !0), "IFRAME" === ee.nodeName) De(ee);
              else if (ee.nodeType === Node.ELEMENT_NODE)
                for (const Pe of ee.querySelectorAll("iframe")) De(Pe)
            }
          }
          Pe && Se("clickToPlay")
        },
        ve = new MutationObserver(Je);
      ze(xe);
      for (const Me of xe.querySelectorAll("iframe")) De(Me);
      se++, xe.setAttribute(ye, "");
      const pe = setInterval((() => {
        if (Je(ve.takeRecords()), !Fe) {
          for (const ee of xe.querySelectorAll("iframe")) De(ee);
          if ((0, Me.e)(xe)) Se("frame");
          else
            for (const ee of Le(xe))
              if (ee.autoplay ? je.add(ee) : je.has(ee) && Ze.add(ee), me(ee) && (he(ee) || Ze.has(ee) && !ee.autoplay)) return void Se("video")
        }
      }), le);
      let Ae = -1 / 0;
      const ne = () => {
          Ae = Date.now()
        },
        Ue = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Me of Ue) Me.addEventListener("resize", ne);
      window.addEventListener("orientationchange", ne);
      const we = Date.now(),
        Ee = we + Pe + Xe,
        Te = () => {
          const Pe = Ae + He - Date.now();
          Pe > 0 && Date.now() < Ee ? oe = setTimeout(Te, Math.min(Pe, Ee - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-we)/1e3}s, letting it take clicks`), Ve("bound"), ee(!1))
        };
      let oe = setTimeout(Te, Pe);
      const ge = setTimeout((() => {
        Se("ended")
      }), Math.max(Pe, Ne));
      return () => {
        Se("ended")
      }
    }
  },
  7688: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      i: () => ye,
      l: () => Me
    });
    const Me = .05,
      qe = .25;

    function ye(ee, Pe) {
      const Ne = Number.parseFloat(Pe.getComputedStyle(ee).opacity);
      return Number.isNaN(Ne) ? 1 : Ne
    }

    function Ye(ee, Pe, Ne) {
      let Me = 1,
        qe = ee;
      for (; null !== qe;) Me *= ye(qe, Ne), qe = qe === Pe ? null : qe.parentElement;
      return Me
    }

    function te(ee) {
      const Pe = ee.ownerDocument.defaultView;
      if (null === Pe) return !1;
      const Ne = Pe.innerWidth * Pe.innerHeight * qe;
      for (const qe of ee.querySelectorAll("iframe")) {
        var ye;
        if (!(qe.clientWidth * qe.clientHeight < Ne || !1 === (null === (ye = qe.checkVisibility) || void 0 === ye ? void 0 : ye.call(qe, {
            visibilityProperty: !0
          }))) && Ye(qe, ee, Pe) >= Me) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);