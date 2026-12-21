export const id = 112;
export const ids = [112];
export const modules = {
  10288: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      AdinPlaySdkAdaptor: () => Fk
    });
    var rk = jk(1796),
      Yk = jk(152),
      Qk = jk(1516),
      wk = jk(938),
      Tk = jk(5890),
      ck = jk(5893);

    function yk(kk) {
      let Rk = 0;
      kk("addEventListener", 2, ((kk, jk) => {
        if (!jk) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === kk.gdprApplies && (0, Tk.noteNoGdprChoiceComing)();
        const rk = function(kk) {
          const Rk = "useractioncomplete" === kk.eventStatus || "tcloaded" === kk.eventStatus && !!kk.tcString;
          return kk.gdprApplies && Rk ? ck.b.every((Rk => !0 === kk.purpose.consents[Rk])) : null
        }(kk);
        if (null === rk) return;
        const Yk = ++Rk;
        if (!rk) return void(0, Tk.updateAnalyticsConsent)(!1);
        const Qk = window.__tcfapi;
        Qk ? Qk("getNonIABVendorConsents", 2, ((kk, jk) => {
          var rk;
          Yk === Rk && (0, Tk.updateAnalyticsConsent)(jk && !0 === (null === (rk = kk.nonIabVendorConsents) || void 0 === rk ? void 0 : rk[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Uk = jk(920),
      Ak = jk(6072),
      Ck = jk(2009);

    function Ek(kk) {
      const Rk = Array.isArray(kk) ? kk.flat(2)[0] : void 0;
      if ("string" !== typeof Rk) return "";
      const jk = Rk.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Uk.k.test(jk) ? jk : ""
    }

    function Gk(kk) {
      return "number" === typeof kk && Number.isSafeInteger(kk) && kk >= 0 ? kk : 0
    }

    function Lk(kk) {
      var Rk, jk, rk;
      const Yk = "string" === typeof kk ? kk : "",
        Qk = "" === Yk ? null : null !== (Rk = null === (jk = document.getElementById(Yk)) || void 0 === jk ? void 0 : jk.closest(`[${Ak.b}]`)) && void 0 !== Rk ? Rk : null,
        wk = null !== (rk = null === Qk || void 0 === Qk ? void 0 : Qk.getAttribute(Ak.b)) && void 0 !== rk ? rk : "";
      return {
        placement: Uk.n.test(wk) ? wk : "",
        adUnit: ((null === Qk || void 0 === Qk ? void 0 : Qk.id) || Yk).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Uk.bb)
      }
    }
    class Dk {
      constructor() {
        this.counts = new Map
      }
      add(kk) {
        const Rk = JSON.stringify(kk),
          jk = this.counts.get(Rk);
        void 0 === jk ? (this.counts.set(Rk, {
          count: kk,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : jk.ads = Math.min(jk.ads + 1, Uk.Z)
      }
      send() {
        for (const {
            count: kk,
            ads: Rk
          }
          of this.counts.values())(0, Ck.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...kk,
          count: Rk
        });
        this.counts.clear()
      }
    }
    class bk {
      constructor() {
        this.domains = new WeakMap
      }
      requested(kk) {
        const Rk = null === kk || void 0 === kk ? void 0 : kk.slot;
        var jk;
        "object" === typeof Rk && null !== Rk && this.domains.set(Rk, Ek(null === (jk = Rk.getTargeting) || void 0 === jk ? void 0 : jk.call(Rk, "hb_adomain")))
      }
      rendered(kk) {
        var Rk;
        if ("object" !== typeof kk || null === kk) return "";
        const jk = this.domains.get(kk);
        return this.domains.delete(kk), null !== jk && void 0 !== jk ? jk : Ek(null === (Rk = kk.getTargeting) || void 0 === Rk ? void 0 : Rk.call(kk, "hb_adomain"))
      }
    }

    function Bk(kk, Rk) {
      return jk => {
        try {
          Rk(jk)
        } catch (rk) {
          console.error(`AD: couldn't count ${kk}`, rk)
        }
      }
    }

    function Ik() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Rk = new Dk,
        jk = new bk;
      let rk = !1;
      const Yk = Bk("a GPT request", (kk => {
          jk.requested(kk)
        })),
        Qk = Bk("a GPT render", (kk => {
          rk || function(kk, Rk, jk) {
            var rk, Yk;
            !1 === (null === jk || void 0 === jk ? void 0 : jk.isEmpty) && kk.add({
              ...Lk(null === (rk = jk.slot) || void 0 === rk || null === (Yk = rk.getSlotElementId) || void 0 === Yk ? void 0 : Yk.call(rk)),
              source: "gpt",
              advertiserDomain: Rk.rendered(jk.slot),
              gptAdvertiserId: Gk(jk.advertiserId),
              gptOrderId: Gk(jk.campaignId)
            })
          }(Rk, jk, kk)
        })),
        wk = function(kk, Rk, jk) {
          let rk = 0,
            Yk = null;
          const Qk = () => {
            Yk = null;
            const wk = Rk();
            "function" === typeof(null === wk || void 0 === wk ? void 0 : wk.push) ? wk.push(jk): ++rk < 120 ? Yk = setTimeout(Qk, 1e3) : console.warn(`AD: no ${kk} to count ads from`)
          };
          return Qk(), () => {
            null !== Yk && clearTimeout(Yk)
          }
        }("googletag.cmd", (() => {
          var Rk;
          return null === (Rk = kk.googletag) || void 0 === Rk ? void 0 : Rk.cmd
        }), Bk("GPT's events: no listeners", (() => {
          var Rk, jk, rk, wk;
          const Tk = null === (Rk = kk.googletag) || void 0 === Rk || null === (jk = Rk.pubads) || void 0 === jk ? void 0 : jk.call(Rk);
          null === Tk || void 0 === Tk || null === (rk = Tk.addEventListener) || void 0 === rk || rk.call(Tk, "slotRequested", Yk), null === Tk || void 0 === Tk || null === (wk = Tk.addEventListener) || void 0 === wk || wk.call(Tk, "slotRenderEnded", Qk)
        }))),
        Tk = setInterval((() => {
          Rk.send()
        }), 3e5),
        ck = (0, Ck.onFlushingClientAnalyticsEvents)((() => {
          Rk.send()
        }));
      return () => {
        rk || (rk = !0, wk(), clearInterval(Tk), ck(), Rk.send())
      }
    }
    var dk = jk(7650),
      lk = jk(7652),
      Sk = jk(2357);
    const qk = "data-preroll-unseen";

    function nk() {
      const kk = document.getElementById(dk.l);
      if (null === kk) return () => {};
      let Rk = !1,
        jk = null;
      const rk = () => {
          if (Rk) return;
          ! function(kk) {
            const Rk = kk.ownerDocument.defaultView;
            if (null === Rk) return;
            const jk = (kk, rk) => {
              const Yk = rk * (0, lk.h)(kk, Rk),
                Qk = Yk < lk.j;
              Qk !== kk.hasAttribute(qk) && (Qk ? kk.setAttribute(qk, "") : kk.removeAttribute(qk));
              for (const Rk of kk.children) jk(Rk, Yk)
            };
            jk(kk, 1)
          }(kk);
          const Yk = null !== kk.firstElementChild && function() {
            if ((0, Sk.i)()) return !0;
            const kk = (0, Sk.e)();
            return null !== kk && performance.now() - kk.endedAt < 5e3
          }();
          Yk && null === jk ? jk = setInterval(rk, 250) : Yk || null === jk || (clearInterval(jk), jk = null)
        },
        Yk = new MutationObserver(rk);
      return Yk.observe(kk, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Sk.s)(rk), rk(), () => {
        Rk = !0, Yk.disconnect(), null !== jk && clearInterval(jk)
      }
    }
    var Kk = jk(835),
      ak = jk(132);
    const pk = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      zk = dk.u;
    class Fk extends rk.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = pk, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, wk.canonicaliseZonesWhenIdle)(pk), (0, Tk.setUpGtag)({
            tcfCmp: !0
          }), nk(), await (0, Qk.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void yk(window.__tcfapi);
            let kk = 0;
            const Rk = window.setInterval((() => {
              kk++;
              const jk = window.__tcfapi;
              jk ? (window.clearInterval(Rk), yk(jk)) : kk >= 150 && window.clearInterval(Rk)
            }), 200)
          }(), Ik(), "bloxd" === Kk.siteUsed && (0, Yk.e)() && "1" === ak.currentUrl.getSearchParam("hash") && jk.e(350).then((() => jk(43844))).then((kk => {
            let {
              startVenatusHashedEmailId: Rk
            } = kk;
            Rk()
          })).catch((kk => {
            console.error("AD: Failed to load the hashed email ID:", kk)
          })), new Fk
      }
      playRewarded(kk, Rk) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const jk = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: jk
            })
          })), window.adStartSoPause(kk, {
            onFailCb: Rk
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Rk()
      }
      playVideoAd(kk, Rk) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Rk ? ` (alias: ${Rk})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Rk
          })
        })), window.adStartSoPause(kk)) : (kk(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(kk) {
        return (0, dk.e)(kk)
      }
      isVideoAdLayerShowing() {
        const kk = document.getElementById(dk.l);
        return null !== kk && kk.childElementCount > 0 && "none" !== getComputedStyle(kk).display
      }
      clearUnseenVideoAd() {
        const kk = document.getElementById(dk.l);
        if (null === kk) return;
        const Rk = () => {
          null !== kk.firstChild && kk.replaceChildren(), "none" !== kk.style.display && (kk.style.display = "none")
        };
        Rk(), this.stopKeepingCleared();
        const jk = new MutationObserver(Rk);
        jk.observe(kk, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const rk = setTimeout((() => {
          this.stopKeepingCleared()
        }), zk);
        this.stopKeepingCleared = () => {
          jk.disconnect(), clearTimeout(rk), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(kk) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Rk,
          alias: jk
        } = kk;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Rk,
            alias: jk
          })
        })), console.log("AD: Requested aip banner", document.getElementById(kk.divId), jk ? `(alias: ${jk})` : "")
      }
      clearBanner(kk) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(kk.divId)
        })), console.log(`AD: Clearing aip banner ad ${kk.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(kk, Rk) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(kk.divId, Rk)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(kk, Rk) {
            Rk.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7650: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ik,
      h: () => Ak,
      l: () => Yk,
      p: () => Ck,
      s: () => Qk,
      u: () => Dk
    });
    var rk = jk(7652);
    const Yk = "preroll",
      Qk = "data-preroll-waiting",
      wk = 1e4,
      Tk = /click the play icon/i,
      ck = 200;
    let yk = 0,
      Uk = null;

    function Ak() {
      return {
        waiting: yk > 0,
        newest: Uk
      }
    }

    function Ck() {
      const kk = document.getElementById(Yk);
      return null === kk ? null : Ek(kk).filter(Gk).map((kk => ({
        width: kk.clientWidth,
        height: kk.clientHeight,
        state: kk.ended ? "ended" : Lk(kk) ? "playing" : "paused",
        playedS: kk.currentTime
      })))
    }

    function Ek(kk) {
      const Rk = [...kk.querySelectorAll("video")];
      for (const jk of kk.querySelectorAll("iframe")) {
        let kk = null;
        try {
          kk = jk.contentDocument
        } catch {}
        null !== kk && Rk.push(...Ek(kk))
      }
      return Rk
    }

    function Gk(kk) {
      return kk.clientWidth > 1 && kk.clientHeight > 1
    }

    function Lk(kk) {
      return !kk.paused && kk.currentTime > 0
    }
    const Dk = 6e4,
      bk = 1e3,
      Bk = 5e3;

    function Ik(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dk;
      const Ak = document.getElementById(Yk);
      if (null === Ak) return kk(!0), () => {};
      const Ck = {
        opened: null,
        shown: null
      };
      Uk = Ck;
      let Ik = !1;
      const dk = kk => {
        Ik || (Ik = !0, Ck.opened = {
          why: kk,
          at: performance.now()
        }, clearTimeout(ik), yk--, 0 === yk && Ak.removeAttribute(Qk))
      };
      let lk = !1;
      const Sk = Rk => {
          if (lk) return;
          lk = !0, clearInterval(tk), clearTimeout(Vk), Zk.disconnect(), Kk.clear();
          for (const kk of Jk) kk.removeEventListener("resize", xk);
          window.removeEventListener("orientationchange", xk), zk.abort();
          const jk = Ik;
          dk(Rk), "ended" !== Rk && (jk && (Ck.shown = {
            why: Rk,
            at: performance.now()
          }), kk(!0))
        },
        qk = new WeakSet,
        nk = new WeakSet,
        Kk = new Set,
        ak = kk => {
          Zk.observe(kk, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        pk = new WeakSet,
        zk = new AbortController,
        Fk = kk => {
          if (lk) return;
          pk.has(kk) || (pk.add(kk), kk.addEventListener("load", (() => {
            Fk(kk)
          }), {
            signal: zk.signal
          }));
          let Rk = null;
          try {
            Rk = kk.contentDocument
          } catch {}
          if (null !== Rk && !Kk.has(Rk)) {
            Kk.add(Rk), ak(Rk);
            for (const kk of Rk.querySelectorAll("iframe")) Fk(kk)
          }
        },
        Hk = kk => {
          let Rk = !1;
          for (const Yk of kk) {
            var jk;
            "characterData" === Yk.type && Tk.test(null !== (jk = Yk.target.textContent) && void 0 !== jk ? jk : "") && (Rk = !0), "attributes" === Yk.type && (null === Yk.oldValue || Yk.target.hasAttribute("autoplay") || qk.add(Yk.target));
            for (const kk of Yk.addedNodes) {
              var rk;
              if (Tk.test(null !== (rk = kk.textContent) && void 0 !== rk ? rk : "") && (Rk = !0), "IFRAME" === kk.nodeName) Fk(kk);
              else if (kk.nodeType === Node.ELEMENT_NODE)
                for (const Rk of kk.querySelectorAll("iframe")) Fk(Rk)
            }
          }
          Rk && Sk("clickToPlay")
        },
        Zk = new MutationObserver(Hk);
      ak(Ak);
      for (const rk of Ak.querySelectorAll("iframe")) Fk(rk);
      yk++, Ak.setAttribute(Qk, "");
      const tk = setInterval((() => {
        if (Hk(Zk.takeRecords()), !lk) {
          for (const kk of Ak.querySelectorAll("iframe")) Fk(kk);
          if ((0, rk.d)(Ak)) Sk("frame");
          else
            for (const kk of Ek(Ak))
              if (kk.autoplay ? nk.add(kk) : nk.has(kk) && qk.add(kk), Gk(kk) && (Lk(kk) || qk.has(kk) && !kk.autoplay)) return void Sk("video")
        }
      }), ck);
      let Xk = -1 / 0;
      const xk = () => {
          Xk = Date.now()
        },
        Jk = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const rk of Jk) rk.addEventListener("resize", xk);
      window.addEventListener("orientationchange", xk);
      const Nk = Date.now(),
        vk = Nk + Rk + Bk,
        fk = () => {
          const Rk = Xk + bk - Date.now();
          Rk > 0 && Date.now() < vk ? ik = setTimeout(fk, Math.min(Rk, vk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Nk)/1e3}s, letting it take clicks`), dk("bound"), kk(!1))
        };
      let ik = setTimeout(fk, Rk);
      const Vk = setTimeout((() => {
        Sk("ended")
      }), Math.max(Rk, jk));
      return () => {
        Sk("ended")
      }
    }
  },
  7652: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => Qk,
      j: () => rk
    });
    const rk = .05,
      Yk = .25;

    function Qk(kk, Rk) {
      const jk = Number.parseFloat(Rk.getComputedStyle(kk).opacity);
      return Number.isNaN(jk) ? 1 : jk
    }

    function wk(kk, Rk, jk) {
      let rk = 1,
        Yk = kk;
      for (; null !== Yk;) rk *= Qk(Yk, jk), Yk = Yk === Rk ? null : Yk.parentElement;
      return rk
    }

    function Tk(kk) {
      const Rk = kk.ownerDocument.defaultView;
      if (null === Rk) return !1;
      const jk = Rk.innerWidth * Rk.innerHeight * Yk;
      for (const Yk of kk.querySelectorAll("iframe")) {
        var Qk;
        if (!(Yk.clientWidth * Yk.clientHeight < jk || !1 === (null === (Qk = Yk.checkVisibility) || void 0 === Qk ? void 0 : Qk.call(Yk, {
            visibilityProperty: !0
          }))) && wk(Yk, kk, Rk) >= rk) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);