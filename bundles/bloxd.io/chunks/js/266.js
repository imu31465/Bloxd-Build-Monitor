export const id = 266;
export const ids = [266, 303];
export const modules = {
  38865: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      EverythingMenu: () => DL,
      preloadAchievementsBody: () => LL
    });
    var rk = jk(76),
      Yk = jk(94),
      Qk = jk(1454),
      wk = jk(1212),
      Tk = jk(4311),
      ck = jk(117),
      yk = jk(1528),
      Uk = jk(2604),
      Ak = jk(6928),
      Ck = jk(1902),
      Ek = jk(21),
      Gk = jk(1386),
      Lk = jk(1397),
      Dk = jk(1963),
      bk = jk(460),
      Bk = jk(776),
      Ik = jk(835),
      dk = jk(38874),
      lk = jk(2567),
      Sk = jk(5099),
      qk = jk(1888),
      nk = jk(39),
      Kk = jk(6825);
    const ak = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function pk(kk) {
      return ak.has(kk) ? Uk.gameBridge.lookup("oq", null) : null
    }

    function zk(kk) {
      if (!(0, Bk.B)(Ek.c.get("clientEscMenuOptions")[kk])) return Ek.c.get("clientEscMenuOptions")[kk];
      const Rk = pk(kk);
      return null !== Rk ? Rk[ak.get(kk)] : nk.k.getItem(kk)
    }

    function Fk(kk, Rk, jk) {
      return null !== jk && kk >= Rk && jk > kk
    }

    function Hk(kk) {
      let Rk, jk = null;
      const rk = {
        own(rk) {
          const Yk = function(kk, Rk) {
            if ((0, Bk.B)(nk.k.getItem(kk))) return null;
            const jk = "vertical" === ak.get(kk) ? 1 : 0;
            return (0, lk.e)((0, Ak.c)()[jk], Rk[jk], (0, dk.d)(Rk)[jk])
          }(kk, rk);
          return void 0 !== Rk && Yk === Rk || (jk = Yk), jk
        },
        toSave(kk, jk, Yk) {
          const Qk = rk.own(Yk);
          return Rk = Fk(kk, jk, Qk) ? Qk : kk, Rk
        }
      };
      return rk
    }

    function Zk(kk, Rk, jk) {
      return rk => {
        const Yk = Rk.own(jk);
        return Fk(rk, kk, Yk) ? `\u2066${`${Yk}\xa0\u2192\xa0${rk}`}\u2069` : String(rk)
      }
    }

    function tk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
      if ("useTouchControls" === kk) return void(0, Kk.e)(Rk);
      kk in Ek.c.get("clientEscMenuOptions") && Ek.c.setClientEscMenuOptions({
        [kk]: Rk
      });
      const rk = pk(kk);
      null !== rk && Uk.gameBridge.send("setChunkAddDistance", {
        ...rk,
        [ak.get(kk)]: Rk
      }), nk.k.setItem(kk, jk)
    }
    var Xk = jk(920),
      xk = jk(1995);
    const Jk = /party\s*voice/i;
    let Nk = !1;

    function vk(kk) {
      return Object.keys(kk).some((kk => kk.startsWith("__reactFiber$")))
    }
    const fk = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function ik(kk) {
      var Rk;
      return (null !== (Rk = kk.textContent) && void 0 !== Rk ? Rk : "").replace(/\s+/g, " ").trim()
    }

    function Vk(kk) {
      for (const Rk of function(kk) {
          const Rk = new Set;
          for (const jk of kk.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Rk.add(jk);
          for (const jk of [kk, ...kk.querySelectorAll(fk)])
            for (const kk of jk.children) Rk.add(kk);
          return [...Rk]
        }(kk))
        if (!vk(Rk) || !Rk.matches(fk) && Jk.test(ik(Rk))) return Rk;
      return null
    }

    function sk(kk) {
      return kk.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const uk = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Pk(kk) {
      const Rk = document.createTreeWalker(kk, NodeFilter.SHOW_TEXT, {
        acceptNode: kk => {
          var Rk, jk;
          return uk.has(null !== (Rk = null === (jk = kk.parentElement) || void 0 === jk ? void 0 : jk.tagName.toUpperCase()) && void 0 !== Rk ? Rk : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Qk = Rk.nextNode(); null !== Qk; Qk = Rk.nextNode()) {
        var jk;
        const kk = (null !== (jk = Qk.textContent) && void 0 !== jk ? jk : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== kk) {
          var rk, Yk;
          return (null !== (rk = null === (Yk = kk.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Yk ? void 0 : Yk[0]) && void 0 !== rk ? rk : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function mk(kk, Rk) {
      const jk = sk(Rk).slice(0, 40) || "blank";
      return `${(sk(kk.toLowerCase())||"none").slice(0,Math.max(23,Xk.kb-1-jk.length))}:${jk}`.slice(0, Xk.kb)
    }
    const hk = ["bug", "feedback"],
      gk = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ek = ["idea", "balance", "like", "dislike", "other"],
      Wk = {
        bug: gk,
        feedback: ek
      },
      Ok = ["minor", "moderate", "urgent"];
    const Mk = ["image/png", "image/jpeg", "image/webp"],
      kR = [...Mk, "video/mp4", "video/webm"];
    const RR = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      jR = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var rR = jk(38879),
      YR = jk(761),
      QR = jk(1556),
      wR = jk(1543),
      TR = jk(1463);
    const cR = 1024 * Number.parseInt("32KB", 10),
      yR = ["recentErrors", "deviceLines"];

    function UR(kk) {
      var Rk;
      return (new TextEncoder).encode(null !== (Rk = JSON.stringify(kk)) && void 0 !== Rk ? Rk : "").length
    }

    function AR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var kk, Rk;
          const jk = null !== (kk = null === (Rk = TR.userContextManager.peekCurrentUserContext()) || void 0 === Rk ? void 0 : Rk.getMetricsCookies()) && void 0 !== kk ? kk : null;
          return cR - (null === jk ? 4096 : UR(jk) + 512)
        }(),
        jk = kk;
      for (const rk of yR) {
        if (UR(jk) <= Rk) break;
        const kk = {
          ...jk.context
        };
        delete kk[rk], jk = {
          ...jk,
          context: kk
        }
      }
      return jk
    }
    var CR = jk(778),
      ER = jk(446),
      GR = jk(1998),
      LR = jk(2324),
      DR = jk(6059),
      bR = jk(2471),
      BR = jk(1802),
      IR = jk(1249),
      dR = jk(1583);
    async function lR(kk, Rk) {
      let jk;
      const rk = new Promise((kk => {
        jk = setTimeout((() => {
          kk(!1)
        }), Rk)
      }));
      try {
        return await Promise.race([kk.then((() => !0)), rk])
      } finally {
        clearTimeout(jk)
      }
    }
    var SR = jk(1245),
      qR = jk(1807),
      nR = jk(1949);

    function KR(kk, Rk) {
      const jk = 10 ** Rk;
      return Math.round(kk * jk) / jk
    }

    function aR(kk, Rk) {
      return `${KR(kk,1)}x${KR(Rk,1)}`
    }

    function pR(kk, Rk, jk, rk) {
      return `${aR(kk,Rk)}+${KR(jk,1)}+${KR(rk,1)}`
    }

    function zR() {
      var kk, Rk;
      const jk = [`inner ${aR(window.innerWidth,window.innerHeight)}`, `screen ${aR(window.screen.width,window.screen.height)}`],
        rk = window.visualViewport;
      rk && jk.push(`visual ${pR(rk.width,rk.height,rk.offsetLeft,rk.offsetTop)}@${KR(rk.scale,2)}`), jk.push(`dpr ${KR(window.devicePixelRatio,2)}`, "fullscreen " + ((0, nR.w)() ? "yes" : "no"));
      const Yk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.type;
      Yk && jk.push(`orientation ${Yk}`);
      const Qk = null !== (Rk = document.getElementById("wasm-game-canvas")) && void 0 !== Rk ? Rk : document.getElementById("noa-canvas");
      if (Qk) {
        const kk = Qk.getBoundingClientRect(),
          Rk = "hidden" === getComputedStyle(Qk).visibility ? " hidden" : "";
        jk.push(`canvas ${pR(kk.width,kk.height,kk.left,kk.top)}${Rk}`)
      } else jk.push("canvas none");
      return jk.join(" ")
    }
    let FR = null;
    var HR = jk(2440);
    async function ZR(kk) {
      const Rk = RR,
        rk = (0, IR.h)(),
        Yk = {
          build: "" === rk ? String(CR.d) : `${CR.d}+${rk}`,
          client: bR.r.client,
          site: Ik.siteUsed,
          userAgent: navigator.userAgent.slice(0, Rk.userAgentLength),
          language: dR.i.get().getCurrentLanguageCode()
        },
        Qk = (0, SR.peekVisitSessionId)();
      null !== Qk && (Yk.visitSessionId = Qk);
      const wk = (0, GR.b)().route.slice(0, Rk.routeLength);
      "" !== wk && (Yk.route = wk), Yk.viewport = function() {
        var kk;
        return null !== (kk = FR) && void 0 !== kk ? kk : zR()
      }().slice(0, Rk.stringLength);
      const Tk = (0, DR.j)();
      null !== Tk && (Yk.replayRecordingId = Tk);
      const ck = LR.appBridge.appHello;
      if (ck) {
        Yk.app = {
          platform: ck.platform
        };
        const kk = [ck.appVersion, "" === ck.build ? "" : `(${ck.build})`].filter(Boolean).join(" ");
        "" !== kk && (Yk.app.version = kk.slice(0, Rk.stringLength))
      }
      const yk = (0, qR.m)();
      null !== yk.renderBackend && (Yk.renderBackend = yk.renderBackend.slice(0, Rk.stringLength));
      const Uk = (0, BR.e)();
      if (null !== Uk.gameNameWithVariation) {
        Yk.game = Uk.gameNameWithVariation, null !== Uk.lobbyName && (Yk.lobby = (0, ER.F)(Uk.lobbyName) ? String(Uk.lobbyName) : "private");
        const kk = function(kk) {
          if (null !== kk) try {
            return new URL(kk).host || void 0
          } catch {
            return
          }
        }(Uk.websocketUrl);
        void 0 !== kk && (Yk.serverId = kk.slice(0, Rk.stringLength)), null !== yk.fps && (Yk.fps = Math.round(10 * yk.fps) / 10), null !== yk.pingMs && (Yk.pingMs = Math.round(yk.pingMs))
      } else void 0 !== kk && "" !== kk && (Yk.game = kk.slice(0, Rk.stringLength));
      const Ak = function() {
        const kk = RR.recentErrorFieldLength;
        return (0, HR.m)().slice(-RR.recentErrors).map((Rk => {
          let {
            atMs: jk,
            kind: rk,
            code: Yk,
            message: Qk,
            fingerprint: wk
          } = Rk;
          const Tk = {
            atMs: Math.round(jk),
            kind: rk.slice(0, kk),
            code: Yk.slice(0, kk),
            message: Qk
          };
          return null !== wk && (Tk.fingerprint = wk), Tk
        }))
      }();
      Ak.length > 0 && (Yk.recentErrors = Ak);
      const Ck = await async function() {
        let kk;
        return await lR((async () => {
          const Rk = await jk.e(39).then((() => jk(10213)));
          await lR(Rk.clientHintsRead, 300), kk = Rk.debugDeviceLines().slice(0, RR.deviceLines).map((kk => kk.slice(0, RR.deviceLineLength)))
        })().catch((kk => {
          console.warn("The player report's device lines didn't load", kk)
        })), 1500), kk
      }();
      return void 0 !== Ck && (Yk.deviceLines = Ck), Yk
    }
    var oR = jk(1018),
      tR = jk(1760);
    let XR = null,
      xR = null,
      JR = !1,
      NR = null,
      vR = 0;
    const fR = new Set;

    function iR() {
      var kk;
      return !0 === (null !== (kk = XR) && void 0 !== kk ? kk : xR) && !JR
    }

    function VR() {
      for (const Rk of [...fR]) try {
        Rk()
      } catch (kk) {
        console.warn("A player report listener threw", kk)
      }
    }

    function sR() {
      return null !== NR || null !== XR || performance.now() < vR || (NR = (0, tR.i)(oR.P).catch((kk => (console.warn("The player reports flag couldn't be read", kk), null))).then((kk => {
        NR = null;
        const Rk = iR();
        var jk;
        null === kk || kk.DA ? (vR = performance.now() + 6e4, xR = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.on) && void 0 !== jk ? jk : null) : XR = kk.on, iR() !== Rk && VR()
      }))), iR()
    }

    function uR(kk) {
      const {
        maxAttachments: Rk,
        contentTypes: jk
      } = function(kk) {
        return kk ? {
          maxAttachments: 2,
          contentTypes: Mk
        } : {
          maxAttachments: 5,
          contentTypes: kR
        }
      }(kk);
      return {
        maxFiles: Rk,
        contentTypes: jk,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function PR() {
      return uR(function() {
        var kk;
        const Rk = null === (kk = TR.userContextManager.peekCurrentUserContext()) || void 0 === kk ? void 0 : kk.signedInAccountId();
        return void 0 === Rk || null === Rk
      }())
    }

    function mR(kk, Rk) {
      let {
        kind: jk,
        category: rk,
        severity: Yk,
        text: Qk,
        files: wk
      } = kk;
      if (!(jk in Wk)) return "invalid";
      if (!Wk[jk].includes(rk)) return "badCategory";
      if (! function(kk, Rk) {
          return void 0 === Rk || null === Rk ? "bug" !== kk : Ok.includes(Rk)
        }(jk, Yk)) return "badSeverity";
      if (Qk.length < Rk.minTextLength) return "textTooShort";
      if (Qk.length > Rk.maxTextLength) return "textTooLong";
      if (wk.length > Rk.maxFiles) return "tooManyAttachments";
      for (const Tk of wk) {
        if (!Rk.contentTypes.includes(Tk.type)) return "attachmentTypeNotAllowed";
        if (Tk.size < 1) return "invalid";
        if (Tk.size > Rk.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function hR(kk, Rk) {
      const jk = new Set,
        rk = new Set;
      return await Promise.all(kk.map((async kk => {
        const Yk = Rk[kk.index];
        void 0 === Yk || rk.has(kk.index) || (rk.add(kk.index), await async function(kk, Rk) {
          try {
            const jk = await fetch(kk.uploadUrl, {
                method: "PUT",
                headers: kk.headers,
                body: Rk,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, QR.v)(rR.p + (0, rR.q)(Rk.size))
              }),
              rk = jk.ok || 412 === jk.status;
            return rk || console.warn(`A player report attachment's upload was answered ${jk.status}`), rk
          } catch (jk) {
            return console.warn("A player report attachment didn't upload", jk instanceof Error ? jk.name : ""), !1
          }
        }(kk, Yk) && jk.add(kk.index))
      }))), Rk.flatMap(((kk, Rk) => jk.has(Rk) ? [] : [Rk]))
    }

    function gR(kk) {
      if (!(kk instanceof YR.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === kk.httpCode) {
        const Rk = kk.responseBody,
          jk = function(kk) {
            return "string" === typeof kk && jR.includes(kk)
          }(null === Rk || void 0 === Rk ? void 0 : Rk.reason) ? Rk.reason : "invalid";
        return "disabled" === jk ? (function() {
          const kk = iR();
          JR = !0, kk && VR()
        }(), {
          ok: !1,
          reason: jk
        }) : "rateLimited" === jk ? {
          ok: !1,
          reason: jk
        } : {
          ok: !1,
          reason: "refused",
          refusal: jk
        }
      }
      return 429 === kk.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === kk.httpCode || 400 === kk.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function eR(kk) {
      return (0, TR.postJsonWithMetricsCookiesAndJsonResponse)(`${wR.clientSideServerUrls.indexUrl}/index/player-report/submit`, kk, {
        retries: 0
      })
    }
    async function WR(kk) {
      try {
        if (!1 === XR || JR) return {
          ok: !1,
          reason: "disabled"
        };
        const jk = {
            ...kk,
            text: kk.text.trim(),
            files: [...kk.files]
          },
          rk = mR(jk, PR());
        if (null !== rk) return {
          ok: !1,
          reason: "refused",
          refusal: rk
        };
        const Yk = jk.files.map((kk => ({
            contentType: kk.type,
            byteLength: kk.size
          }))),
          Qk = await ZR(jk.game).catch((kk => (console.warn("A player report's context couldn't be read", kk), {}))),
          wk = {
            kind: jk.kind,
            category: jk.category,
            text: jk.text,
            attachments: Yk,
            context: Qk
          };
        let Tk;
        void 0 !== jk.severity && (wk.severity = jk.severity);
        try {
          Tk = await async function(kk) {
            const Rk = AR(kk);
            try {
              return await eR(Rk)
            } catch (jk) {
              const rk = AR(kk, 0);
              if (!(jk instanceof YR.d) || 413 !== jk.httpCode || JSON.stringify(rk) === JSON.stringify(Rk)) throw jk;
              return await eR(rk)
            }
          }(wk)
        } catch (Rk) {
          return gR(Rk)
        }
        const ck = !0 === Tk.attachmentsRefused,
          yk = ck ? [] : await hR(Array.isArray(Tk.uploads) ? Tk.uploads : [], jk.files);
        return {
          ok: !0,
          reportId: String(Tk.reportId),
          attachmentsFailed: yk.length,
          attachmentsRefused: ck
        }
      } catch (jk) {
        return console.warn("A player report couldn't be sent", jk instanceof Error ? jk.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function OR() {
      const [kk, Rk] = (0, rk.useState)(sR);
      return (0, rk.useEffect)((() => {
        const kk = () => {
          Rk(sR())
        };
        return kk(), jk = kk, fR.add(jk), () => {
          fR.delete(jk)
        };
        var jk
      }), []), kk
    }
    var MR = jk(38885),
      kj = jk(38891),
      Rj = jk(1970),
      jj = jk(1867),
      rj = jk(1982),
      Yj = jk(2307),
      Qj = jk(10170),
      wj = jk(38923),
      Tj = jk(4517),
      cj = jk(1413);

    function yj(kk) {
      let {
        setApplySettingsCallback: Rk
      } = kk;
      const {
        clientEscMenuOptions: jk
      } = (0, Ek.p)(["clientEscMenuOptions"]), [Yk, Qk] = (0, rk.useState)(!1), [wk, Tk] = (0, rk.useState)(!1), [ck, yk] = (0, rk.useState)(6400), [Uk, Ak] = (0, rk.useState)(3600), [Ck, Gk] = (0, rk.useState)(!1), [Lk, Dk] = (0, rk.useState)(!1);

      function bk(kk) {
        const Rk = "screenshot" === kk ? Tk : Qk;
        Rk(!0);
        const jk = Ck ? "normals" : Lk ? "depth" : null;
        wj.devTools.downloadScene(kk, {
          width: ck,
          height: Uk,
          colouring: jk
        }).catch((kk => {
          console.error("Couldn't download the scene", kk)
        })).finally((() => {
          Rk(!1)
        }))
      }
      return (0, cj.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, cj.jsx)(Rj.d, {
            onClick: Tj.h,
            children: "Open Console"
          })]
        }), (0, cj.jsx)(Qj.d, {
          label: "Disable Ambient Occlusion",
          checked: jk.disableAmbientOcclusion,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              disableAmbientOcclusion: kk
            }), Rk(Qj.k)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), wj.devTools.supports("ambientLight") && (0, cj.jsx)(Qj.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: jk.ambientLightIntensity,
          onChange: kk => {
            wj.devTools.setAmbientLightIntensity(kk).then((() => {
              Ek.c.setClientEscMenuOptions({
                ambientLightIntensity: kk
              })
            })).catch((kk => {
              console.error("Couldn't set the ambient light", kk)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), wj.devTools.supports("weaponRaycasts") && (0, cj.jsx)(Qj.d, {
          label: "Show Weapon Raycasts",
          checked: jk.showWeaponRaycasts,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              showWeaponRaycasts: kk
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, cj.jsx)(Qj.d, {
          label: "Hide Nametags",
          checked: jk.hideNametags,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              hideNametags: kk
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), wj.devTools.supports("sceneDownload") && (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.d, {
            label: "Apply normal-based coloring",
            checked: Ck,
            onClick: kk => {
              Gk(kk), kk && Dk(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, cj.jsx)(Qj.d, {
            label: "Apply depth-based coloring",
            checked: Lk,
            onClick: kk => {
              Dk(kk), kk && Gk(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, cj.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, cj.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, cj.jsx)(Yj.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (kk, Rk) => {
                const jk = parseInt(kk) || 6400;
                yk(jk)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: ck.toString()
            }), (0, cj.jsx)("span", {
              children: "X"
            }), (0, cj.jsx)(Yj.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (kk, Rk) => {
                const jk = parseInt(kk) || 3600;
                Ak(jk)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Uk.toString()
            }), (0, cj.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, cj.jsxs)(Rj.d, {
                onClick: () => {
                  bk("screenshot")
                },
                disabled: wk,
                children: [wk && (0, cj.jsx)(rj.c, {}), "Download Screenshot"]
              }), (0, cj.jsxs)(Rj.d, {
                onClick: () => {
                  bk("glb")
                },
                disabled: Yk,
                children: [Yk && (0, cj.jsx)(rj.c, {}), "Download GLB"]
              })]
            })]
          }), (0, cj.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Uj = jk(4009),
      Aj = jk(5680),
      Cj = jk(38932),
      Ej = jk(4867),
      Gj = jk(4886),
      Lj = jk(2034),
      Dj = jk(787),
      bj = jk(2814),
      Bj = jk(2973),
      Ij = jk(38939),
      dj = jk(2015),
      lj = jk(472),
      Sj = jk(745),
      qj = jk(4203),
      nj = jk(2731),
      Kj = jk(6783),
      aj = jk(1559),
      pj = jk(4708),
      zj = jk(1828),
      Fj = jk(4655),
      Hj = jk(5085);

    function Zj(kk) {
      let {
        preview: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), rk = (0, Hj.i)(Rk, "store:retiredRankRefundText"), Yk = Rk.premiumCurrency.toLocaleString();
      return (0, cj.jsx)(cj.Fragment, {
        children: jk("store:retiredRankRefundText", {
          time: rk,
          amount: Yk,
          superFriendLimit: (0, aj.c)([Sj.s.rank]),
          friendLimit: (0, aj.c)([])
        })
      })
    }

    function oj(kk, Rk) {
      zj.NotificationProvider.showAlertPopup({
        title: kk,
        textOpts: Rk,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function tj(kk, Rk, jk) {
      const rk = Rk instanceof YR.d ? Rk.errorMessageForUser : null;
      null === rk && console.error(`Retired rank refund: ${kk} failed:`, Rk), oj(null !== rk && void 0 !== rk ? rk : jk)
    }

    function Xj(kk) {
      let {
        className: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), [Yk, Qk] = (0, rk.useState)(!1);
      return (0, cj.jsx)(Rj.e, {
        className: Rk,
        loading: Yk,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Qk(!0), async function() {
            let kk;
            try {
              kk = await (0, pj.h)()
            } catch (Rk) {
              return void tj("loading the preview", Rk, "store:rankCheckFailed")
            }
            if (!0 === await zj.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, cj.jsx)(Zj, {
                  preview: kk
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const kk = await (0, pj.k)();
              (await TR.userContextManager.getCurrentUserContext()).setRanks(kk.ranks), Fj.premiumCurrencyWalletStore.refresh(), oj("store:retiredRankRefunded", {
                title: {
                  amount: kk.premiumCurrency.toLocaleString()
                }
              })
            } catch (Rk) {
              tj("refunding", Rk, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Qk(!1)
          }))
        },
        children: jk("store:retiredRankRefund")
      })
    }
    var xj = jk(4730),
      Jj = jk(6769),
      Nj = jk(6776);
    var vj = jk(6647),
      fj = jk(4871),
      ij = jk(9954);
    var Vj = jk(9977);

    function sj(kk) {
      let {
        className: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), rk = function() {
        const {
          userContext: kk
        } = (0, Qk.d)(), {
          superRankInfo: Rk
        } = kk, jk = (0, lj.Lc)(Rk) ? Rk.tier : null, rk = null === jk ? null : (0, Sj.l)(jk), Yk = null === rk ? null : {
          entitlementId: rk,
          placementId: (0, qj.o)(Sj.g.id).placementId
        }, wk = (0, ij.b)(Yk, null !== jk || kk.ranksMayChange);
        return {
          ...wk,
          tierId: null === wk.subscription ? null : jk
        }
      }();
      return (0, cj.jsx)(Vj.c, {
        management: rk,
        name: null === rk.tierId ? "" : jk((0, qj.o)(rk.tierId).nameKey),
        className: Rk
      })
    }
    var uj = jk(3224),
      Pj = jk(4688),
      mj = jk(2691),
      hj = jk(4756),
      gj = jk(4660),
      ej = jk(2205),
      Wj = jk(4795),
      Oj = jk(9961),
      Mj = jk(9967);

    function kr(kk) {
      const {
        t: Rk,
        selectedLanguage: jk
      } = (0, yk.D)(), {
        userContext: Yk
      } = (0, Qk.d)(), {
        superRankInfo: wk
      } = Yk, Tk = (0, mj.usePurchasesAllowed)(), ck = kk && ((0, lj.Lc)(wk) || Yk.ranksMayChange) && Tk, {
        accountId: Uk,
        data: Ak
      } = (0, gj.m)(Wj.d, ck);
      if ((0, rk.useEffect)((() => {
          if (ck) return Wj.d.watchAccount(), Wj.d.refreshOnPush(ej.d, "billing")
        }), [ck]), !ck || !(0, lj.Lc)(wk) || null === Ak || Uk !== Yk.whamm) return null;
      const Ck = (0, Sj.l)(wk.tier),
        Ek = null === Ck ? null : (0, Mj.e)(Ak, Ck, Date.now());
      if (null === Ek) return null;
      const Gk = Ek.renews ? "store:renewsOn" : "store:endsOn",
        Lk = (0, yk.e)(jk.code, Gk, Ek.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Dk = (0, mj.getBillingStore)(),
        bk = null !== Dk && (0, hj.h)(Dk) ? (0, Oj.f)(Ak, Dk) : null;
      return {
        text: Rk(Gk, {
          date: Lk
        }),
        manageUrl: bk
      }
    }
    var Rr = jk(5191),
      jr = jk(5269),
      rr = jk(1383),
      Yr = jk.n(rr);

    function Qr(kk) {
      let {
        subscribable: Rk,
        days: jk,
        price: Yk,
        buying: Qk,
        onBuyDays: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), [ck, Uk] = (0, rk.useState)(mj.subscriptionsSold), Ak = (0, Rr.e)(Rk && ck), Ck = Rk && ck && !Ak;
      return (0, cj.jsxs)(cj.Fragment, {
        children: [Rk && (0, cj.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, cj.jsx)(jr.b, {
            onOfferedChange: Uk,
            source: "accountSettings"
          })
        }), Ck && (0, cj.jsx)(Rr.c, {
          days: jk,
          price: Yk,
          disabled: Qk,
          onClick: wk
        }), !Ck && (0, cj.jsxs)(Rj.j, {
          className: Yr()("AccountSettingsHyperRankProlong", {
            GemSalientB: Ak
          }),
          loading: Qk,
          onClick: wk,
          children: [(0, cj.jsx)(qj.i, {}), Tk("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: jk,
            price: Yk
          })]
        })]
      })
    }
    var wr = jk(1606),
      Tr = jk(38951),
      cr = jk(5591),
      yr = jk(4268);

    function Ur() {
      const {
        t: kk
      } = (0, yk.D)(), {
        data: Rk,
        failed: jk
      } = (0, gj.m)(cr.e, !0);
      return 0 === (null === Rk || void 0 === Rk ? void 0 : Rk.length) || null === Rk && !jk ? null : (0, cj.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, cj.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("paymentHistory:title")
        }), null === Rk && jk && (0, cj.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: kk("paymentHistory:loadFailed")
        }), null !== Rk && (0, cj.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Rk.map((Rk => (0, cj.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, cj.jsx)(yr.c, {
              entry: Rk
            }), (0, cj.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, cj.jsx)("div", {
                children: (0, yr.i)(kk, Rk)
              }), (0, cj.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(Rk.at).toLocaleDateString(), "number" === typeof Rk.orderId && ` \xb7 ${kk("paymentHistory:order",{orderId:Rk.orderId})}`]
              })]
            })]
          }, (0, cr.c)(Rk))))
        })]
      })
    }
    var Ar = jk(2720),
      Cr = jk(9938),
      Er = jk(9945),
      Gr = jk(9989),
      Lr = jk(3178),
      Dr = jk(9969),
      br = jk(5021),
      Br = jk(4277),
      Ir = jk(9987);

    function dr() {
      return Ar.e ? (0, cj.jsx)(lr, {}) : null
    }

    function lr() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), {
        data: jk,
        failed: rk
      } = (0, Cr.i)(), Yk = (0, ij.b)(Er.i, !0), Qk = null !== (kk = null === jk || void 0 === jk ? void 0 : jk.active) && void 0 !== kk ? kk : [], wk = null !== jk && (jk.ownedCores > 0 || Qk.length > 0) || null !== Yk.subscription && (null !== jk || rk), Tk = null !== jk && Yk.loaded && !wk, ck = (0, Ir.i)(Tk);
      return wk || null !== ck ? (0, cj.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, cj.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, cj.jsx)(Br.f, {}), Rk("memberCores:planName"), null !== jk && jk.ownedCores > 0 && (0, cj.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Rk("memberCores:freeCount", {
              free: String(jk.freeCores),
              owned: String(jk.ownedCores)
            }), ")"]
          })]
        }), null !== ck && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)("div", {
            className: "SettingNote",
            children: Rk("memberCores:getNote")
          }), (0, cj.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, cj.jsxs)(Rj.j, {
              className: "AccountSettingsMemberCoresAction",
              to: Lr.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: Gk.d,
              children: [(0, cj.jsx)(Br.f, {}), Rk("memberCores:fromMonthly", {
                price: (0, br.f)(ck.smallestPlan)
              })]
            })
          })]
        }), wk && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(Dr.d, {
            management: Yk,
            backsMemberships: null === jk || Qk.length > 0
          }), null === jk && (0, cj.jsx)("div", {
            className: "SettingNote",
            children: Rk("memberCores:loadFailed")
          }), Qk.length > 0 && (0, cj.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, Cr.h)(jk, Yk) && (0, cj.jsx)("div", {
              className: "SettingNote",
              children: Rk("memberCores:coresEnded")
            }), Qk.map((kk => (0, cj.jsx)(Gr.b, {
              delegation: kk,
              compact: !0
            }, kk.delegationId)))]
          }), (0, cj.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, cj.jsx)(Rj.e, {
              className: "AccountSettingsMemberCoresAction",
              to: Lr.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: Gk.d,
              children: Rk("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var Sr = jk(2978),
      qr = jk(38956),
      nr = jk(38958);

    function Kr() {
      zj.NotificationProvider.showCustomPopup({
        body: kk => (0, cj.jsx)(nr.c, {
          initialCode: null,
          onSpend: () => {
            kk(), (0, uj.u)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function ar() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, qr.e)() ? (0, cj.jsxs)("div", {
        className: "SettingBox",
        children: [(0, cj.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("giftCardRedeem:settingsLabel")
        }), (0, cj.jsx)(Sr.e, {
          onClick: Kr,
          children: kk("giftCardRedeem:link")
        })]
      }) : null
    }
    var pr = jk(5285),
      zr = jk(1576),
      Fr = jk(1593),
      Hr = jk(7279),
      Zr = jk(1163),
      or = jk(1787),
      tr = jk(3014),
      Xr = jk(4452);
    const xr = {
      appStore: {
        name: Oj.j.appStore,
        ...bk.lc.appStore
      },
      googlePlay: {
        name: Oj.j.googlePlay,
        ...bk.lc.googlePlay
      },
      discord: {
        name: Oj.j.discord,
        ...bk.lc.discord
      }
    };

    function Jr(kk) {
      let {
        warnings: Rk,
        subscriptions: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Rk.map((kk => (0, cj.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: rk(kk)
        }, kk))), null === jk && (0, cj.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: rk("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== jk && jk.length > 0 && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: rk("auth:deleteAccountStoreSubscriptions")
          }), (0, cj.jsx)(Xr.e, {
            className: "DeleteAccountSubtitleLinks",
            links: jk.map((kk => {
              let {
                store: Rk,
                managementUrl: jk
              } = kk;
              return {
                ...xr[Rk],
                url: jk
              }
            }))
          })]
        })]
      })
    }

    function Nr(kk) {
      let {
        deletion: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, yk.D)(), Yk = kk => null === kk ? "" : (0, yk.e)(rk.code, Rk.message, kk, {
        dateStyle: "medium"
      });
      return (0, cj.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [jk(Rk.message, {
          date: Yk(Rk.erasesAt),
          until: Yk(Rk.keptUntil),
          reviewDate: Yk(Rk.reviewAt)
        }), (0, cj.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: jk("auth:accountDeletionFooter")
        })]
      })
    }
    var vr = jk(7303);

    function fr() {
      const {
        userContext: kk,
        isUserContextUpdating: Rk
      } = (0, Qk.d)(), {
        t: jk
      } = (0, yk.D)(), [Yk, wk] = (0, rk.useState)(!1), [Tk, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(null), Gk = (0, tr.e)(), Lk = Rk || Yk, Dk = Yk || Rk && (null === Ak || void 0 === Ak ? void 0 : Ak.account) === kk.whamm;
      return (0, cj.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, cj.jsxs)(Sr.e, {
          onClick: async function() {
            if (!Yk) {
              wk(!0);
              try {
                const Rk = await async function() {
                  const [Rk, rk] = await Promise.all([(0, Oj.b)(), Vr(kk)]);
                  if (!Gk.current) return zr.b.ok();
                  const Yk = (0, Fr.d)(kk.getPlayerName(), !ck.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await zj.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Yk
                        }
                      },
                      subtitle: (0, cj.jsx)(Jr, {
                        warnings: ir(kk.hasLogin(), rk),
                        subscriptions: Rk
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: rk ? jk("auth:deleteAccountTypedConfirm", {
                        playerName: Yk
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return zr.b.ok();
                  const Qk = await (0, TR.postJsonWithMetricsCookiesAndJsonResponse)(`${wR.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Ek.c.get("gameState")
                  }, {
                    retries: 3
                  }, kk.getMetricsCookies());
                  if (Qk.error) return zr.b.error(Qk.error);
                  const {
                    deletion: wk
                  } = Qk;
                  return await zj.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, cj.jsx)(Nr, {
                      deletion: wk
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Ik.isDiscordClient)() && (0, or.r)("User deleted their account"), vr.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Ck({
                    account: kk.whamm
                  }), (0, Hr.f)(kk.whamm, {
                    keepStoredGuest: !0
                  }), zr.b.ok()
                }(), rk = Rk.isError() ? Rk.asError().message : null;
                Uk(rk)
              } catch (Rk) {
                console.error("Failed to delete account:", Rk), Uk(jk("auth:genericDeleteAccountError"))
              }
              wk(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Lk,
          children: [jk("auth:deleteAccount"), Dk ? (0, cj.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, cj.jsx)(rj.c, {})
          }) : (0, cj.jsx)(jj.e, {
            name: "arrow-up-right-from-square"
          })]
        }), Tk && (0, cj.jsx)("div", {
          className: "DeleteAccountError",
          children: Tk
        })]
      })
    }

    function ir(kk, Rk) {
      const jk = kk ? ["auth:deleteAccountPromptWarning"] : [Rk ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, Ik.isDiscordClient)() ? [...jk, "auth:discordActivityKickWarning"] : jk
    }
    async function Vr(kk) {
      try {
        const {
          accountCreatedAt: Rk
        } = await (0, Zr.g)(dj.d.getPlayerProfile(kk, {
          lowerCaseName: kk.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Rk && Date.now() - Rk >= 7 * lj.m
      } catch (Rk) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Rk), !0
      }
    }
    var sr = jk(5387),
      ur = jk(6613),
      Pr = jk(6608);

    function mr() {
      const {
        t: kk
      } = (0, yk.D)(), {
        data: Rk,
        failed: jk
      } = (0, gj.m)(sr.e, !0), rk = null === Rk ? null : (0, sr.f)(Rk);
      return (0, cj.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, cj.jsx)("div", {
          className: "AccountSettingsLabel",
          children: kk("settingsMenu:blockedAndIgnoredPlayers")
        }), null === rk && !jk && (0, cj.jsx)(rj.c, {}), null === rk && jk && (0, cj.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [kk("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, cj.jsx)(Rj.d, {
            className: "SmallTextLight",
            onClick: () => {
              sr.e.refresh()
            },
            children: kk("general:tryAgain")
          })]
        }), 0 === (null === rk || void 0 === rk ? void 0 : rk.length) && (0, cj.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: kk("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== rk && rk.length > 0 && (0, cj.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: rk.map((Rk => {
            let {
              name: jk,
              exclusion: rk
            } = Rk;
            const Yk = Pr.d[rk];
            return (0, cj.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, cj.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: jk
              }), (0, cj.jsx)(Rj.e, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, ur.i)(Yk, jk, {
                    chatMessage: null
                  })
                },
                children: kk(Pr.f[Yk].text)
              })]
            }, jk)
          }))
        })]
      })
    }
    const hr = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        inGame: jk
      } = kk;
      const {
        t: Yk,
        selectedLanguage: wk
      } = (0, yk.D)(), {
        hideSocialLocationFrom: Tk
      } = (0, Ek.p)(["hideSocialLocationFrom"]), Uk = (0, mj.usePurchasesAllowed)(), Ak = (0, pr.g)();
      (0, fj.i)();
      const Ck = (0, Uj.b)(),
        {
          userContext: Lk,
          isUserContextUpdating: Dk
        } = (0, Qk.d)(),
        bk = (0, lj.pc)((0, yk.n)(wk.code, "general:timeLeft"), Lk.superRankInfo),
        Bk = null === (Rk = kr(!0)) || void 0 === Rk ? void 0 : Rk.text,
        Ik = Date.now(),
        dk = (0, nj.i)(Ik),
        lk = (0, qj.x)(Ik),
        Sk = (0, nj.h)(Ik),
        qk = (0, qj.o)(dk.id),
        {
          purchasing: nk,
          error: Kk,
          purchase: ak
        } = (0, Ej.e)(Gj.b),
        pk = Sk && (0, cj.jsxs)(Rj.j, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Pj.b)({
              productId: lk.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, cj.jsx)(qj.i, {}), Yk(qk.giftKey)]
        }),
        zk = (0, qj.k)(Lk.getPlayerRanks(), Ik),
        Fk = (0, qj.s)(Lk.superRankInfo, Ik),
        Hk = function() {
          var kk;
          return (0, xj.e)(oR.cb, (null !== (kk = (0, Nj.f)()) && void 0 !== kk ? kk : Jj.m).settingsLine)
        }(),
        Zk = (0, vj.d)(null !== Fk && void 0 !== Fk ? Fk : Ik, "superRankEnds:settingsLine"),
        tk = dk.id !== Sj.s.id || (0, lj.Lc)(Lk.superRankInfo),
        Xk = tk && !zk && (0, lj.Lc)(Lk.superRankInfo) ? Lk.superRankInfo : null,
        Jk = bk ? Yk("general:timeLeft", {
          time: bk
        }) : !(tk && Uk) && Bk,
        [Nk, vk] = (0, rk.useState)(!1),
        fk = (0, rk.useRef)(null);
      (0, Aj.e)(fk, jk);
      const ik = (0, bj.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Vk = Lk !== TR.NULL_USER_CONTEXT && !Lk.isLoggedIn() && 0 !== (null === ik || void 0 === ik ? void 0 : ik.length),
        [sk, uk] = (0, rk.useState)([]),
        [Pk, mk] = (0, rk.useState)(!1),
        hk = Lk.playerHasRank("youtuber"),
        gk = (0, rk.useCallback)((() => dj.d.getPlayerProfile(Lk, {
          lowerCaseName: Lk.getPlayerName().toLowerCase()
        }).then((kk => {
          uk(kk.socialLinks)
        })).catch((kk => {
          console.error("Failed to refresh social links", kk)
        }))), [Lk]);
      (0, rk.useEffect)((() => {
        const kk = setInterval(Ck, 1e3);
        return () => {
          clearInterval(kk)
        }
      }), [Ck]), (0, rk.useEffect)((() => {
        if (!hk || Dk) return;
        let kk = !1;
        return mk(!0), uk([]), dj.d.getPlayerProfile(Lk, {
          lowerCaseName: Lk.getPlayerName().toLowerCase()
        }).then((Rk => {
          kk || uk(Rk.socialLinks)
        })).catch((kk => {
          console.error("Failed to load social links", kk)
        })).finally((() => {
          kk || mk(!1)
        })), () => {
          kk = !0
        }
      }), [hk, Dk, Lk]);
      const ek = (0, cj.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Yk("homePage:discordNamePopupTitle"), (0, cj.jsxs)(Lj.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Dj.m)({
            name: Lk.getPlayerName()
          }),
          onClick: jk ? void 0 : () => {
            Gk.g.close()
          },
          children: [(0, cj.jsx)(jj.e, {
            name: "arrow-up-right-from-square"
          }), " ", Yk(jk ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [jk && (0, cj.jsx)(wr.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Yk("settingsMenu:accountSettingsInGameWarning")
        }), jk && (0, cj.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: ek
        }), (0, cj.jsxs)("div", {
          ref: fk,
          className: Yr()("AccountSettingsLockable", {
            AccountSettingsLocked: jk
          }),
          "data-pad-ignore": jk || void 0,
          children: [(0, cj.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!jk && ek, (0, cj.jsx)(Ij.d, {})]
          }), (0, cj.jsx)(Qj.d, {
            label: (() => {
              if ((0, aj.o)(Tk)) {
                const kk = (0, yk.n)(wk.code, "general:timeLeft"),
                  Rk = (0, lj.ab)(kk, Date.now(), Tk + aj.n);
                return `${Yk("settingsMenu:hideSocialLocation")} (${Yk("general:timeLeft",{time:Rk})})`
              }
              return Yk("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const kk = !(0, aj.o)(Tk);
              (0, xk.reportAnalyticsClick)({
                id: "social.hide_location",
                value: kk ? "on" : "off"
              }), vk(!0), dj.d.setHideSocialLocation(Lk, kk).then((() => {
                Ek.c.set({
                  hideSocialLocationFrom: kk ? Date.now() : null
                })
              })).finally((() => {
                vk(!1)
              }))
            },
            checked: (0, aj.o)(Tk),
            disabled: Nk
          }), hk && (0, cj.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, cj.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Yk("settingsMenu:socialLinks")
            }), Pk && (0, cj.jsx)(rj.c, {}), !Pk && (0, cj.jsx)(Tr.d, {
              socialLinks: sk,
              editable: !0,
              userContext: Lk,
              onLinksUpdated: gk
            })]
          }), (0, cj.jsxs)("div", {
            className: "SettingBox",
            children: [(0, cj.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Yk(Vk ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, cj.jsx)(Bj.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, Cj.e)(Lk) && (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, cj.jsx)(Cj.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, cj.jsx)(fr, {})]
          }), null !== Xk && (0, cj.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, cj.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, cj.jsx)(qj.e, {
                tierId: Xk.tier
              })
            }), (0, cj.jsx)(sj, {})]
          }), !zk && Uk && (0, cj.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, cj.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, cj.jsx)(qj.e, {
                tierId: dk.id
              })
            }), null !== Fk && (0, cj.jsx)(Kj.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: Fk,
              timeLeft: Hk ? Zk : void 0
            }), (0, cj.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, cj.jsxs)(Rj.j, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, uj.u)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, cj.jsx)(qj.i, {}), Yk(null !== Fk ? "store:upgradeToHyperRank" : qk.getKey)]
              }), null !== Fk && (0, cj.jsx)(Xj, {
                className: "AccountSettingsHyperRankProlong"
              }), pk]
            }), (0, cj.jsx)(pr.c, {
              ...Ak
            })]
          }), zk && (0, cj.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, cj.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, cj.jsx)(qj.e, {
                tierId: dk.id
              }), Jk && (0, cj.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", Jk, ")"]
              })]
            }), tk && (0, cj.jsx)(sj, {}), Uk && Sk && (0, cj.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, lj.Lc)(Lk.superRankInfo) && (0, cj.jsx)(Qr, {
                subscribable: dk.id === Sj.g.id,
                days: lk.product.days,
                price: lk.price,
                buying: nk,
                onBuyDays: () => {
                  ak(lk.id, "accountSettings")
                }
              }), pk]
            }), Kk && (0, cj.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Yk(Kk)
            }), (0, cj.jsx)(pr.c, {
              ...Ak
            })]
          }), (0, cj.jsx)(dr, {}), (0, cj.jsx)(ar, {}), (0, cj.jsx)(Ur, {}), ck.featureFlags.useSocialFeatures && (0, cj.jsx)(mr, {})]
        })]
      })
    }));
    var gr = jk(38977),
      er = jk(5237),
      Wr = jk(38991),
      Or = jk(2663),
      Mr = jk(12798),
      kY = jk(38993);

    function RY() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, Or.i)("localPlayerAlive") ? (0, cj.jsx)(Mr.c, {
        icon: "camera-alt",
        title: kk("screenshotMode:title"),
        sub: kk("screenshotMode:entrySub"),
        onClick: kY.e
      }) : null
    }
    var jY = jk(39006),
      rY = jk(6733),
      YY = jk(4553);

    function QY() {
      const {
        state: kk
      } = (0, rY.A)();
      return (0, YY.i)() && (0, rY.g)(kk) ? (0, cj.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, cj.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, cj.jsx)(Rj.d, {
          onClick: () => {
            var kk, Rk;
            Gk.g.close();
            (null !== (kk = null === (Rk = (0, YY.n)()) || void 0 === Rk ? void 0 : Rk.changePicks) && void 0 !== kk ? kk : rY.h)()
          },
          children: "Change"
        })]
      }) : null
    }
    const wY = [.8, .9, 1, 1.1, 1.25];

    function TY(kk, Rk) {
      if (null !== kk && "site" !== kk) return Rk("disableChat" === kk ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const cY = (0, rk.memo)((function(kk) {
      let {
        inGame: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, yk.D)(), {
        clientEscMenuOptions: Yk,
        showDebugOverlay: Qk,
        isTouchScreen: wk
      } = (0, Ek.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Uk = (0, Tk.i)("hideCoordinates"), Ak = (0, Wr.g)();
      let Ck = "settingsMenu:showCoordinates",
        Gk = "settingsMenu:showChunkCoordinates";

      function Lk(kk) {
        const Rk = new Intl.DisplayNames([kk], {
          type: "language"
        }).of(kk);
        return Rk.charAt(0).toUpperCase() + Rk.slice(1)
      }
      return Uk && (Ck = "settingsMenu:showCoordinatesHidden", Gk = "settingsMenu:showChunkCoordinatesHidden"), (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, cj.jsx)(QY, {}), Rk && ck.featureFlags.canUseInviteLinks && (0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: jk("settingsMenu:inviteLink")
          }), (0, cj.jsx)(gr.e, {})]
        }), (0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: jk("settingsMenu:language")
          }), (0, cj.jsx)(er.c, {
            options: Object.entries(yk.j).map((kk => {
              let [Rk, jk] = kk;
              return {
                label: (0, cj.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, cj.jsx)("img", {
                    src: jk.flagImg,
                    alt: "flag"
                  }), (0, cj.jsxs)("span", {
                    children: [Lk(Rk), " ", (0, cj.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", Rk, ")"]
                    })]
                  })]
                }),
                value: Rk
              }
            })),
            value: rk.code,
            onChange: kk => {
              dR.i.get().setCurrentLanguage(kk.value)
            }
          })]
        }), (0, cj.jsx)(Qj.f, {
          label: jk("settingsMenu:uiSize"),
          options: wY.map((kk => ({
            value: String(kk),
            label: `${Math.round(100*kk)}%`
          }))),
          value: String(Yk.uiSize),
          onChange: kk => {
            Ek.c.setClientEscMenuOptions({
              uiSize: Number(kk)
            })
          },
          circleInfoText: jk("settingsMenu:uiSizeInfo")
        }), Rk && wk && (0, jY.d)() && (0, cj.jsx)(RY, {}), !(0, ck.isMobileApp)() && (0, nR.o)() && ck.featureFlags.useForceRotateForceFullscreenOverlay && (0, cj.jsx)(Qj.d, {
          label: jk("settingsMenu:disableFullscreenMode"),
          checked: Yk.disableFullscreen,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              disableFullscreen: kk
            })
          }
        }), (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.d, {
            label: jk(Ck),
            checked: Yk.showCoordinates,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showCoordinates: kk
              })
            },
            disabled: Uk
          }), (0, cj.jsx)(Qj.d, {
            label: jk(Gk),
            checked: Yk.showChunkCoordinates,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showChunkCoordinates: kk
              })
            },
            disabled: Uk
          }), (0, cj.jsx)(Qj.d, {
            label: jk("settingsMenu:showFps"),
            checked: Yk.showFPS,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showFPS: kk
              })
            }
          }), "site" !== Ak && (0, cj.jsx)(Qj.d, {
            label: jk("settingsMenu:showChat"),
            checked: null === Ak && Yk.showChat,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showChat: kk
              })
            },
            disabled: null !== Ak,
            note: TY(Ak, jk)
          }), (0, cj.jsx)(Qj.d, {
            label: jk("settingsMenu:showDebugOverlay"),
            checked: Qk,
            onClick: kk => {
              Ek.c.set({
                showDebugOverlay: kk
              })
            }
          }), (0, cj.jsx)(Qj.d, {
            label: jk("settingsMenu:showNewItemIndicator"),
            checked: Yk.showNewItemIndicator,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showNewItemIndicator: kk
              })
            }
          }), (0, cj.jsx)(Qj.d, {
            label: jk("settingsMenu:showTeamSymbols"),
            checked: Yk.showTeamSymbols,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showTeamSymbols: kk
              })
            },
            circleInfoText: jk("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, cj.jsx)(Qj.d, {
          label: jk("settingsMenu:legacyNavigationBar"),
          checked: Yk.legacyNavigationBar,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              legacyNavigationBar: kk
            })
          },
          circleInfoText: jk("settingsMenu:legacyNavigationBarInfo")
        })]
      })
    }));

    function yY(kk) {
      return `${Math.round(100*kk)}%`
    }
    const UY = (0, rk.memo)((function() {
      const {
        t: kk
      } = (0, yk.D)(), {
        soundVolume: Rk,
        musicVolume: jk,
        clientEscMenuOptions: rk
      } = (0, Ek.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.g, {
            name: kk("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: jk,
            onChange: kk => {
              Ek.c.set({
                musicVolume: Math.round(100 * kk) / 100
              })
            },
            format: yY
          }), (0, cj.jsx)(Qj.g, {
            name: kk("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Rk,
            onChange: kk => {
              Ek.c.set({
                soundVolume: Math.round(100 * kk) / 100
              })
            },
            format: yY
          })]
        }), (0, cj.jsx)(Qj.d, {
          label: kk("settingsMenu:showSoundDirections"),
          checked: rk.showSoundDirections,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              showSoundDirections: kk
            })
          },
          circleInfoText: kk("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var AY = jk(1128),
      CY = jk(3192),
      EY = jk(3182);
    const GY = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function LY() {
      const {
        t: kk
      } = (0, yk.D)(), Rk = (0, tr.e)(), {
        mobilePushNotificationsCanAsk: jk
      } = (0, Ek.p)(["mobilePushNotificationsCanAsk"]), [Yk, Qk] = (0, rk.useState)(null), [wk, Tk] = (0, rk.useState)(!1), [ck, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(!1), Gk = (0, rk.useCallback)((() => {
        (0, CY.c)().then((kk => {
          Rk.current && (Qk(kk), Tk(!1))
        })).catch((kk => {
          console.error("Failed to load push notification targets:", kk), Rk.current && Tk(!0)
        }))
      }), [Rk]), Lk = (0, rk.useCallback)((() => {
        (0, EY.i)().then((kk => {
          Rk.current && Uk((() => kk))
        }))
      }), [Rk]);
      (0, rk.useEffect)((() => {
        Gk()
      }), [Gk]), (0, rk.useEffect)((() => {
        Lk()
      }), [Lk, jk]), (0, Dk.e)(CY.g, Gk);
      const bk = null === Yk ? [] : Object.keys(GY).filter((kk => Yk[kk] > 0));
      return (0, cj.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, cj.jsx)("div", {
          className: "SliderText",
          children: kk("notificationSettings:pushNotifications")
        }), null === Yk && wk && (0, cj.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: kk("notificationSettings:pushTargetsLoadFailed")
        }), null !== Yk && 0 === bk.length && (0, cj.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: kk("notificationSettings:pushTargetsNone")
        }), bk.length > 0 && (0, cj.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: bk.map((Rk => {
            var jk;
            return (0, cj.jsx)("li", {
              children: kk(GY[Rk], {
                count: null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk[Rk]) && void 0 !== jk ? jk : 0
              })
            }, Rk)
          }))
        }), null !== ck && (0, cj.jsx)(Rj.d, {
          className: "PushNotificationSettingsButton",
          loading: Ak,
          onClick: () => {
            Ck(!0), ck().catch((kk => {
              console.error("Failed to turn on push notifications:", kk)
            })).finally((() => {
              Rk.current && (Ck(!1), Lk())
            }))
          },
          children: kk("notificationSettings:pushTurnOn")
        })]
      })
    }
    var DY = jk(4575),
      bY = jk(3162),
      BY = jk(2220);
    async function IY() {
      return "dailyDropReminderAsked_" + (await TR.userContextManager.getCurrentUserContext()).whamm
    }

    function dY(kk) {
      return async function(kk) {
        if (kk.remindersOn || (0, Ek.f)(Ek.c.get("gameState"))) return null;
        const Rk = await IY();
        if (null !== nk.k.getItem(Rk)) return null;
        const [jk, rk] = await Promise.all([(0, EY.i)().catch((kk => (console.error("Couldn't tell whether this device can take push notifications:", kk), null))), lY()]);
        if (null === jk && !rk) return null;
        if (null !== jk && ((0, bY.b)() || (0, EY.j)())) return null;
        return {
          askedKey: Rk,
          requester: jk
        }
      }(kk).catch((kk => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", kk), null)))
    }

    function lY() {
      return (0, CY.c)().then((kk => kk.app + kk.browser + kk.msnPlay > 0), (kk => (console.error("Couldn't tell where push notifications reach this account:", kk), !0)))
    }
    async function SY(kk) {
      const Rk = (0, DY.y)({
          remindersOn: !0
        }),
        jk = null === kk ? Promise.resolve() : kk(),
        [rk, Yk] = await Promise.allSettled([Rk, jk]);
      "rejected" === rk.status && console.error("Failed to turn on Lucky Skin Block reminders:", rk.reason), "rejected" === Yk.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Yk.reason), "rejected" !== rk.status && "rejected" !== Yk.status || BY.e.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const qY = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      nY = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function KY(kk) {
      let {
        setting: Rk,
        value: jk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), Qk = (0, tr.e)(), [wk, Tk] = (0, rk.useState)(null), [ck, Uk] = (0, rk.useState)(!1), [Ak, Ck] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        "remindersOn" === Rk && (0, EY.i)().then((kk => {
          Qk.current && Ck((() => kk))
        }), (kk => {
          console.error("Couldn't tell whether this device can take push notifications:", kk)
        }))
      }), [Rk, Qk]), (0, cj.jsx)(Qj.d, {
        className: Yr()({
          DailyDropSettingFailed: ck
        }),
        label: Yk(nY[Rk].label),
        checked: null !== wk && void 0 !== wk ? wk : jk,
        note: ck ? Yk("dailyDrop:settingFailed") : void 0,
        onClick: kk => {
          null === wk && (Tk(kk), Uk(!1), kk && null !== Ak && Ak().catch((kk => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", kk)
          })), (0, DY.u)("daily_drop.setting", `${nY[Rk].reportAs}_${kk?"on":"off"}`), "remindersOn" === Rk && IY().then((kk => {
            nk.k.setItem(kk, !0)
          }), (kk => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", kk)
          })), (0, DY.y)("hidden" === Rk ? {
            hidden: kk
          } : {
            remindersOn: kk
          }).catch((kk => {
            console.error(`Failed to save the Lucky Skin Block's ${Rk} setting:`, kk), Qk.current && Uk(!0)
          })).finally((() => {
            Qk.current && Tk(null)
          })))
        }
      })
    }
    const aY = (0, rk.memo)((function() {
      const {
        t: kk
      } = (0, yk.D)(), {
        clientEscMenuOptions: Rk
      } = (0, Ek.p)(["clientEscMenuOptions"]), {
        userContext: jk
      } = (0, Qk.d)(), rk = jk.dailyDrop;
      return (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ck.featureFlags.useSocialFeatures && (0, cj.jsx)(Qj.f, {
          label: kk("notificationSettings:friendRequests"),
          options: AY.b.map((Rk => ({
            value: Rk,
            label: kk(qY[Rk].label)
          }))),
          value: Rk.friendRequestNotifications,
          onChange: kk => {
            Ek.c.setClientEscMenuOptions({
              friendRequestNotifications: kk
            })
          },
          circleInfoText: (0, cj.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: AY.b.map((Rk => (0, cj.jsxs)("div", {
              children: [(0, cj.jsx)("b", {
                children: kk(qY[Rk].label)
              }), ": ", kk(qY[Rk].info)]
            }, Rk)))
          })
        }), ck.featureFlags.useSocialFeatures && (0, cj.jsx)(Qj.d, {
          label: kk("settingsMenu:showFriendOnlineToasts"),
          checked: Rk.showFriendOnlineToasts,
          onClick: kk => {
            Ek.c.setClientEscMenuOptions({
              showFriendOnlineToasts: kk
            })
          }
        }), null !== rk && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(KY, {
            setting: "remindersOn",
            value: rk.remindersOn
          }), (0, cj.jsx)(KY, {
            setting: "hidden",
            value: rk.hidden
          })]
        }), (0, cj.jsx)(LY, {})]
      })
    }));
    var pY = jk(933),
      zY = jk(1032),
      FY = jk(1082),
      HY = jk(5775),
      ZY = jk(5769),
      oY = jk(29),
      tY = jk(1175),
      XY = jk(1192),
      xY = jk(1178);

    function JY() {
      const {
        t: kk
      } = (0, yk.D)(), {
        clientEscMenuOptions: Rk
      } = (0, Ek.p)(["clientEscMenuOptions"]), jk = (0, xY.o)(tY.m), Yk = (0, rk.useRef)({
        landscape: !1,
        portrait: !1
      });
      Yk.current.landscape ||= (0, XY.c)(), Yk.current.portrait ||= (0, XY.d)();
      const Qk = function(kk, Rk, jk) {
        return kk ? Rk ? ["portrait", "landscape"] : ["portrait"] : jk ? ["landscape", "portrait"] : ["landscape"]
      }(jk, Yk.current.landscape, Yk.current.portrait);
      return (0, cj.jsx)(cj.Fragment, {
        children: Qk.map((jk => {
          const rk = function(kk) {
              return "portrait" === kk ? "cameraFOVPortrait" : "cameraFOV"
            }(jk),
            Yk = "portrait" === jk || Qk.length > 1,
            wk = kk("portrait" === jk ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, cj.jsx)(Qj.g, {
            name: Yk ? `${kk("settingsMenu:fieldOfView")} (${wk})` : kk("settingsMenu:fieldOfView"),
            min: tY.i,
            max: tY.f,
            step: 1,
            initValue: Rk[rk],
            onChange: kk => {
              Ek.c.setClientEscMenuOptions("cameraFOVPortrait" === rk ? {
                cameraFOVPortrait: kk
              } : {
                cameraFOV: kk
              })
            }
          }, jk)
        }))
      })
    }
    var NY = jk(39008);
    var vY = jk(6933),
      fY = jk(39010);

    function iY() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), {
        clientEscMenuOptions: jk
      } = (0, Ek.p)(["clientEscMenuOptions"]), [Yk, Qk] = (0, rk.useState)(!1), [wk, Tk] = (0, rk.useState)(!1), ck = () => {
        Qk((0, fY.u)()), Tk((0, vY.g)("pixelScale"))
      };
      (0, rk.useEffect)((() => (ck(), (0, fY.z)(ck))), []), (0, Dk.e)("appManagerUpdated|clientEscMenuOptions", ck);
      const Uk = jk.pixelSmoothing && (wk || Yk) ? (0, cj.jsx)(VY, {
        on: !wk
      }) : null;
      return (0, cj.jsx)(Qj.g, {
        name: Rk("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (kk = jk.pixelScale) && void 0 !== kk ? kk : 1,
        onChange: kk => {
          const Rk = kk !== Ek.c.get("clientEscMenuOptions").pixelScale || (0, fY.r)();
          Rk && (0, vY.j)("pixelScale"), Ek.c.setClientEscMenuOptions({
            pixelScale: kk
          }), Rk && (0, fY.f)()
        },
        circleInfoText: Rk("settingsMenu:pixelScaleInfo"),
        note: Yk ? Rk("settingsMenu:pixelScaleLowered") : void 0,
        format: kk => `${kk}x`,
        labelAction: Uk
      })
    }

    function VY(kk) {
      let {
        on: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)();
      return (0, cj.jsx)(Rj._, {
        ariaLabel: jk("settingsMenu:pixelScaleAutoLabel"),
        active: Rk,
        pressed: Rk,
        onClick: () => {
          Rk ? (0, vY.j)("pixelScale") : ((0, vY.e)("pixelScale"), Ek.c.setClientEscMenuOptions({
            pixelScale: (0, ck.getDeviceDefaultPixelScale)()
          })), (0, fY.f)()
        },
        children: jk("settingsMenu:pixelScaleAuto")
      })
    }
    var sY = jk(39019),
      uY = jk(39026),
      PY = jk(39028);

    function mY(kk) {
      var Rk, Yk, Qk;
      let {
        minChunkAddDist: wk,
        getValue: Uk,
        onChange: Ak,
        setApplySettingsCallback: Ck
      } = kk;
      const {
        t: Gk
      } = (0, yk.D)(), {
        clientEscMenuOptions: Lk
      } = (0, Ek.p)(["clientEscMenuOptions", "showDistantNametags"]), [, Ik] = (0, rk.useReducer)((kk => kk + 1), 0);
      (0, Dk.e)("updatedChunkLoadDist", Ik);
      const lk = (0, rk.useRef)(Lk.antiAliasing),
        Sk = (0, rk.useRef)(Lk.useWebGpu),
        [qk, Kk] = (0, rk.useState)(null),
        [ak, pk] = (0, rk.useState)(!1),
        [zk, Fk] = (0, rk.useState)((() => (0, ZY.g)(ck.featureFlags.settings.canUseShaderPacks))),
        [tk] = (0, rk.useState)((() => Ek.c.isWebGpuDefaultOff())),
        [Xk] = (0, rk.useState)(zY.m),
        [xk] = (0, rk.useState)(FY.p),
        [Jk] = (0, rk.useState)((() => !0 === nk.k.getItem(bk.wc)));
      (0, rk.useEffect)((() => {
        let kk = !1;
        return (0, ck.hasUsableWebGpuAdapter)().then((async Rk => {
          const jk = !Rk && await (0, PY.f)();
          kk || (Kk(Rk || jk), pk(jk))
        })), (0, ZY.k)(ck.featureFlags.settings.canUseShaderPacks) && (0, HY.h)().then((async Rk => {
          const rk = null !== Rk && await async function(kk) {
            const [{
              isShaderPackActive: Rk
            }, {
              loadPageShaderPackCompiler: rk
            }] = await Promise.all([jk.e(204).then((() => jk(10144))), Promise.all([jk.e(110), jk.e(197)]).then((() => jk(10111)))]);
            return Rk(kk, await rk())
          }(Rk);
          kk || Fk(rk)
        })), () => {
          kk = !0
        }
      }), []);
      const Nk = (!(zk && !Jk) || !ak) && qk,
        vk = function(kk, Rk, jk, rk, Yk, Qk) {
          return Qk ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, NY.b)(jk, rk) && !0 === Rk ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Rk ? "settingsMenu:newWebGpu" : Yk ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: kk && !1 !== Rk,
            disabled: !0 !== Rk
          }
        }(Lk.useWebGpu, Nk, zk, tk, Xk, xk),
        fk = (0, Tk.i)("lightingOverride"),
        ik = !(0, Bk.B)(fk);
      let Vk = "settingsMenu:enableLighting";
      ik && (Vk = fk ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const sk = kk => {
          var Rk, jk;
          const rk = null !== (Rk = kk.antiAliasing) && void 0 !== Rk ? Rk : Lk.antiAliasing,
            Yk = null !== (jk = kk.useWebGpu) && void 0 !== jk ? jk : Lk.useWebGpu,
            Qk = rk !== lk.current || Yk !== Sk.current;
          Ck(Qk ? Qj.k : null)
        },
        uk = (0, Tk.i)("fogChunkDistanceOverride"),
        Pk = (0, Tk.i)("fogBlockDistanceOverride"),
        mk = !(0, Bk.B)(uk) || !(0, Bk.B)(Pk),
        hk = mk ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [gk, ek] = (0, dk.d)(wk),
        [Wk, Ok] = (0, uY.c)(wk),
        Mk = Gk("settingsMenu:chunkLoadDistanceDeviceLimit"),
        kR = Math.min(null !== (Rk = Uk("chunkHorizAddDist")) && void 0 !== Rk ? Rk : wk[0], Wk),
        [RR] = (0, rk.useState)((() => Hk("chunkHorizAddDist"))),
        [jR] = (0, rk.useState)((() => Hk("chunkVertAddDist"))),
        rR = !mk && function(kk, Rk) {
          return !0 === kk.showFog && kk.fogChunkDistance > Rk
        }(Lk, kR);
      return (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.g, {
            name: Gk("settingsMenu:horizontalChunkLoadDistance"),
            min: wk[0],
            max: gk,
            selectableMax: Wk,
            cappedNote: Mk,
            cappedNoteOnPush: !0,
            formatLabel: Zk(Wk, RR, wk),
            step: 1,
            initValue: kR,
            onChange: kk => {
              !0 === Uk("showFog") && kk < Uk("fogChunkDistance") && Ak("fogChunkDistance", kk), Ak("chunkHorizAddDist", kk, RR.toSave(kk, Wk, wk)), oY.l.EA("updatedChunkLoadDist")
            },
            circleInfoText: Gk("settingsMenu:chunkLoadDistanceInfo")
          }), (0, cj.jsx)(Qj.g, {
            name: Gk("settingsMenu:verticalChunkLoadDistance"),
            min: wk[1],
            max: ek,
            selectableMax: Ok,
            cappedNote: Mk,
            cappedNoteOnPush: !0,
            formatLabel: Zk(Ok, jR, wk),
            step: 1,
            initValue: Math.min(null !== (Yk = Uk("chunkVertAddDist")) && void 0 !== Yk ? Yk : wk[1], Ok),
            onChange: kk => {
              Ak("chunkVertAddDist", kk, jR.toSave(kk, Ok, wk)), oY.l.EA("updatedChunkLoadDist")
            },
            circleInfoText: Gk("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.d, {
            label: Gk(hk),
            checked: Lk.showFog,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showFog: kk
              })
            },
            disabled: mk,
            className: Yr()({
              SettingBoxWarning: rR
            })
          }), (0, cj.jsx)(Qj.g, {
            name: Gk("settingsMenu:fogChunkDistance"),
            min: wk[0],
            max: pY.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Qk = Lk.fogChunkDistance) && void 0 !== Qk ? Qk : wk[0],
            onChange: kk => {
              Ek.c.setClientEscMenuOptions({
                fogChunkDistance: kk
              }), oY.l.EA("fogChunkDistanceChanged", kk)
            },
            circleInfoText: Gk("settingsMenu:fogChunkDistanceInfo"),
            disabled: mk || !1 === Uk("showFog"),
            className: Yr()({
              SettingBoxWarning: rR
            })
          }), rR && (0, cj.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Gk("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(JY, {}), (0, cj.jsx)(iY, {})]
        }), (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.d, {
            label: Gk("settingsMenu:chunkFadeIn"),
            checked: Lk.chunkFadeIn,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                chunkFadeIn: kk
              })
            },
            circleInfoText: Gk("settingsMenu:chunkFadeInInfo")
          }), wj.devTools.supports("chunkBorders") && (0, cj.jsx)(Qj.d, {
            label: Gk("settingsMenu:showChunkBorders"),
            checked: Lk.showChunkBorders,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                showChunkBorders: kk
              })
            },
            circleInfoText: Gk("settingsMenu:showChunkBordersInfo")
          }), (0, cj.jsx)(Qj.d, {
            label: Gk(Vk),
            checked: Lk.enableLighting,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                enableLighting: kk
              })
            },
            disabled: ik
          }), (0, cj.jsx)(Qj.d, {
            label: Gk("settingsMenu:disableViewBobbing"),
            checked: Lk.disableBobbing,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                disableBobbing: kk
              })
            },
            circleInfoText: Gk("settingsMenu:disableViewBobbingInfo")
          }), (0, cj.jsx)(Qj.d, {
            label: Gk("settingsMenu:antiAliasing"),
            checked: Lk.antiAliasing,
            onClick: kk => {
              sk({
                antiAliasing: kk
              }), (0, vY.j)("antiAliasing"), Ek.c.setClientEscMenuOptions({
                antiAliasing: kk
              })
            },
            circleInfoText: Gk("settingsMenu:antiAliasingInfo")
          }), (0, cj.jsx)(Qj.d, {
            label: Gk("settingsMenu:pixelSmoothing"),
            checked: Lk.pixelSmoothing,
            onClick: kk => {
              Ek.c.setClientEscMenuOptions({
                pixelSmoothing: kk
              })
            },
            circleInfoText: Gk("settingsMenu:pixelSmoothingInfo")
          }), (0, cj.jsx)(Qj.d, {
            label: Gk("settingsMenu:distantNametags"),
            checked: (0, sY.d)(),
            onClick: kk => {
              Ek.c.set({
                showDistantNametags: kk
              })
            },
            circleInfoText: Gk("settingsMenu:distantNametagsInfo")
          }), (0, cj.jsx)(Qj.d, {
            label: Gk(vk.translationKey),
            checked: vk.checked,
            onClick: kk => {
              sk({
                useWebGpu: kk
              }), Ek.c.setWebGpuSettingByToggle(kk)
            },
            circleInfoText: Gk("settingsMenu:newWebGpuInfo"),
            disabled: vk.disabled
          })]
        })]
      })
    }
    var hY = jk(12772),
      gY = jk(39035),
      eY = jk(12781),
      WY = jk(12874),
      OY = jk(39040);
    const MY = {
        color: 16777215,
        name: "white"
      },
      kQ = {
        color: 0,
        name: "black"
      },
      RQ = [MY, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, kQ],
      jQ = [kQ, MY];

    function rQ(kk) {
      return `${kk} px`
    }

    function YQ(kk) {
      return `${kk}%`
    }

    function QQ(kk) {
      let {
        settings: Rk,
        onChange: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)(), Yk = (kk, rk) => {
        jk((0, OY.v)(Rk, kk, rk))
      }, Qk = function(kk, jk) {
        let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rQ;
        const {
          min: Qk,
          max: wk,
          step: Tk
        } = OY.b[kk];
        return (0, cj.jsx)(Qj.g, {
          name: jk,
          min: Qk,
          max: wk,
          step: Tk,
          initValue: Rk[kk],
          format: rk,
          onChange: Rk => {
            Yk(kk, Rk)
          }
        }, kk)
      }, wk = (kk, jk, Qk) => (0, cj.jsx)(WY.c, {
        label: kk,
        value: (0, OY.k)(Rk[jk]),
        swatches: Qk.map((kk => {
          let {
            color: Rk,
            name: jk
          } = kk;
          return {
            colour: (0, OY.k)(Rk),
            label: rk(`crosshairSettings:color_${jk}`)
          }
        })),
        customLabel: rk("crosshairSettings:customColor"),
        onChange: kk => {
          const Rk = (0, OY.o)(kk);
          null !== Rk && Yk(jk, Rk)
        }
      }), Tk = ["lines", "dot", "circle"].filter((kk => Rk[kk])), ck = (kk, jk, rk) => (0, cj.jsx)(Qj.d, {
        label: jk,
        checked: Rk[kk],
        disabled: 1 === Tk.length && Tk[0] === kk,
        circleInfoText: rk,
        onClick: Rk => {
          Yk(kk, Rk)
        }
      }, kk), Uk = "shapes" === Rk.style;
      return (0, cj.jsxs)(cj.Fragment, {
        children: [(0, cj.jsx)(Qj.f, {
          label: rk("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: rk("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: rk("crosshairSettings:styleShapes")
          }],
          value: Rk.style,
          onChange: kk => {
            Yk("style", kk)
          }
        }), wk(rk("crosshairSettings:color"), "color", RQ), Qk("opacity", rk("crosshairSettings:opacity"), YQ), !Uk && Qk("size", rk("crosshairSettings:size"), YQ), Uk && (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ck("lines", rk("crosshairSettings:lines")), Rk.lines && Qk("lineLength", rk("crosshairSettings:lineLength")), Rk.lines && Qk("lineThickness", rk("crosshairSettings:lineThickness")), Rk.lines && Qk("gap", rk("crosshairSettings:gap")), Rk.lines && ck("tStyle", rk("crosshairSettings:tStyle"))]
        }), Uk && (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ck("dot", rk("crosshairSettings:dot")), Rk.dot && Qk("dotSize", rk("crosshairSettings:dotSize"))]
        }), Uk && (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ck("circle", rk("crosshairSettings:circle")), Rk.circle && Qk("circleRadius", rk("crosshairSettings:circleRadius")), Rk.circle && Qk("circleThickness", rk("crosshairSettings:circleThickness"))]
        }), (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Qk("outline", rk("crosshairSettings:outline"), (kk => kk > 0 ? rQ(kk) : rk("crosshairSettings:off"))), Rk.outline > 0 && wk(rk("crosshairSettings:outlineColor"), "outlineColor", jQ)]
        }), ck("growOnClick", rk("crosshairSettings:growOnClick")), Uk && ck("forGuns", rk("crosshairSettings:forGuns"), rk("crosshairSettings:forGunsInfo"))]
      })
    }
    var wQ = jk(1618),
      TQ = jk(7401),
      cQ = jk(7516),
      yQ = jk(7547),
      UQ = jk(7564);
    const AQ = ["sky", "grass", "stone", "sand", "snow", "night"],
      CQ = "4rem";

    function EQ(kk) {
      return {
        backgroundImage: `url(${kk})`,
        backgroundSize: `${CQ} ${CQ}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function GQ(kk) {
      return {
        ...(() => {
          switch (kk) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return EQ(TQ);
            case "stone":
              return EQ(cQ);
            case "sand":
              return EQ(yQ);
            case "snow":
              return EQ(UQ);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function LQ(kk) {
      return Object.freeze({
        ...OY.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...kk
      })
    }
    const DQ = [{
        id: "default",
        settings: OY.f
      }, {
        id: "cross",
        settings: LQ({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: LQ({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: LQ({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: LQ({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: LQ({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: LQ({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: LQ({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      bQ = ["growOnClick", "forGuns"];
    var BQ = jk(39044);

    function IQ(kk) {
      let {
        label: Rk,
        selected: jk,
        onClick: rk,
        className: Yk,
        style: Qk,
        children: wk
      } = kk;
      return (0, cj.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": jk,
        title: Rk,
        "aria-label": Rk,
        "data-pad-focusable": !0,
        className: Yr()("CrosshairBackdropSwatch", Yk, {
          Selected: jk
        }),
        style: Qk,
        onClick: rk,
        children: wk
      })
    }

    function dQ(kk) {
      let {
        backdrop: Rk,
        onChange: jk,
        game: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Yk("crosshairSettings:background"),
        children: [rk && (0, cj.jsx)(IQ, {
          label: Yk("crosshairSettings:bg_game"),
          selected: rk.selected,
          onClick: rk.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, cj.jsx)(jj.e, {
            name: "cube"
          })
        }), AQ.map((kk => (0, cj.jsx)(IQ, {
          label: Yk(`crosshairSettings:bg_${kk}`),
          selected: !(null !== rk && void 0 !== rk && rk.selected) && kk === Rk,
          style: GQ(kk),
          onClick: () => {
            jk(kk)
          }
        }, kk)))]
      })
    }

    function lQ(kk) {
      let {
        settings: Rk,
        touch: jk,
        backdrop: rk,
        onChange: Yk
      } = kk;
      const {
        t: Qk
      } = (0, yk.D)(), wk = function(kk) {
        var Rk;
        return null !== (Rk = DQ.find((Rk => (0, OY.s)(Rk.settings, kk, bQ)))) && void 0 !== Rk ? Rk : null
      }(Rk);
      return (0, cj.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Qk("crosshairSettings:presets"),
        children: DQ.map((kk => {
          const Tk = (null === wk || void 0 === wk ? void 0 : wk.id) === kk.id;
          return (0, cj.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Tk,
            "data-pad-focusable": !0,
            className: Yr()("CrosshairPreset", {
              Selected: Tk
            }),
            onClick: () => {
              Yk(function(kk, Rk) {
                return {
                  ...Rk.settings,
                  growOnClick: kk.growOnClick,
                  forGuns: kk.forGuns
                }
              }(Rk, kk))
            },
            children: [(0, cj.jsx)("div", {
              className: "CrosshairPresetStage",
              style: GQ(rk),
              children: (0, cj.jsx)(BQ.c, {
                settings: kk.settings,
                touch: jk,
                inPreview: !0
              })
            }), (0, cj.jsx)("div", {
              className: "CrosshairPresetName",
              children: Qk(`crosshairSettings:preset_${kk.id}`)
            })]
          }, kk.id)
        }))
      })
    }
    var SQ = jk(2300);

    function qQ(kk, Rk) {
      const [jk, Yk] = (0, rk.useState)(!1), Qk = () => {
        Yk(!1)
      }, [wk, Tk] = (0, rk.useState)(!1), ck = (0, rk.useRef)({
        growOnClick: kk.growOnClick,
        forGuns: kk.forGuns
      });
      (0, rk.useEffect)((() => {
        const Rk = ck.current;
        ck.current = {
          growOnClick: kk.growOnClick,
          forGuns: kk.forGuns
        }, (kk.growOnClick && !Rk.growOnClick || kk.forGuns && !Rk.forGuns) && Tk(!0)
      }), [kk.growOnClick, kk.forGuns]), (0, rk.useEffect)((() => {
        if (!wk) return;
        const kk = setTimeout((() => {
          Tk(!1)
        }), 600);
        return () => {
          clearTimeout(kk)
        }
      }), [wk]);
      const yk = jk || wk;
      return {
        view: {
          pressed: yk,
          spread: yk && kk.forGuns && !kk.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: kk => {
            !kk.target.closest(Rk) && (0, SQ.b)(kk.currentTarget, kk.pointerId) && Yk(!0)
          },
          onPointerUp: Qk,
          onPointerCancel: Qk,
          onLostPointerCapture: Qk
        }
      }
    }

    function nQ(kk) {
      let {
        settings: Rk,
        touch: jk,
        backdrop: rk,
        className: Yk,
        children: Qk,
        label: wk
      } = kk;
      const Tk = qQ(Rk, ".CrosshairStageControls");
      return (0, cj.jsxs)(wr.b, {
        level: 2,
        className: Yr()("CrosshairStage", Yk),
        style: GQ(rk),
        ...Tk.handlers,
        children: [(0, cj.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": wk,
          children: (0, cj.jsx)(BQ.c, {
            settings: Rk,
            touch: jk,
            inPreview: !0,
            ...Tk.view
          })
        }), Qk]
      })
    }
    const KQ = "crosshairFullScreen";

    function aQ(kk) {
      let {
        settings: Rk,
        touch: jk,
        backdrop: Qk,
        onBackdrop: wk,
        inGame: Tk,
        onChange: ck,
        onClose: Uk
      } = kk;
      const {
        t: Ak
      } = (0, yk.D)(), Ck = (0, rk.useRef)(null);
      (0, wQ.y)("popup", Ck, Uk),
      function(kk) {
        const Rk = (0, rk.useRef)(kk);
        Rk.current = kk, (0, rk.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [KQ]: !0
          }, "");
          let kk = !1;
          const jk = () => {
            kk = !0, Rk.current()
          };
          return window.addEventListener("popstate", jk), () => {
            var Rk;
            window.removeEventListener("popstate", jk), !kk && null !== (Rk = window.history.state) && void 0 !== Rk && Rk[KQ] && window.history.back()
          }
        }), [])
      }(Uk);
      const Gk = (0, rk.useRef)(Uk);
      Gk.current = Uk, (0, rk.useEffect)((() => {
        function kk(kk) {
          "Escape" === kk.key && (kk.stopPropagation(), Gk.current())
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), []);
      const Lk = qQ(Rk, ".CrosshairFullScreenPanel"),
        [Dk, bk] = (0, rk.useState)(!0),
        Bk = Dk && Tk;
      (0, rk.useEffect)((() => {
        if (Bk) return Ek.c.set({
          crosshairGameView: !0
        }), () => {
          Ek.c.set({
            crosshairGameView: !1
          })
        }
      }), [Bk]);
      const [Ik, dk] = (0, rk.useState)(!0);
      return (0, Yk.createPortal)((0, cj.jsxs)("div", {
        ref: Ck,
        className: "CrosshairFullScreen",
        style: Bk ? void 0 : GQ(Qk),
        ...Lk.handlers,
        children: [(0, cj.jsx)(BQ.c, {
          settings: Rk,
          touch: jk,
          inEditor: !0,
          ...Lk.view
        }), (0, cj.jsxs)(wr.b, {
          level: 2,
          className: Yr()("CrosshairFullScreenPanel", {
            Collapsed: !Ik
          }),
          children: [(0, cj.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, cj.jsx)(dQ, {
              backdrop: Qk,
              onChange: kk => {
                bk(!1), wk(kk)
              },
              game: Tk ? {
                selected: Bk,
                onSelect: () => {
                  bk(!0)
                }
              } : void 0
            }), (0, cj.jsx)(Rj._, {
              className: "CrosshairPanelToggle",
              ariaLabel: Ak(Ik ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                dk(!Ik)
              },
              children: (0, cj.jsx)(jj.e, {
                name: Ik ? "caret-up" : "pen"
              })
            }), (0, cj.jsx)(Rj.d, {
              className: "CrosshairFullScreenDone",
              onClick: Uk,
              padDefaultFocus: !0,
              children: Ak("crosshairSettings:done")
            })]
          }), Ik && (0, cj.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, cj.jsx)(lQ, {
              settings: Rk,
              touch: jk,
              backdrop: Qk,
              onChange: ck
            }), (0, cj.jsx)(QQ, {
              settings: Rk,
              onChange: ck
            })]
          })]
        })]
      }), document.body)
    }
    var pQ = jk(5415),
      zQ = jk(39059);

    function FQ(kk) {
      let {
        settings: Rk,
        onChange: jk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), Qk = (0, zQ.i)(Rk), [wk, Tk] = (0, pQ.j)(), [ck, Uk] = (0, rk.useState)(!1), Ak = (0, rk.useRef)(null), [Ck, Ek] = (0, pQ.j)(), [Gk, Lk] = (0, rk.useState)(!1);
      return (0, cj.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, cj.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, cj.jsxs)(Rj._, {
            className: Yr()("CrosshairCopy", {
              ActiveSecondaryButton: wk
            }),
            onClick: () => {
              (0, pQ.g)(Qk, {
                useShareSheet: !1,
                onOutcome: kk => {
                  Uk("failed" === kk), "copied" === kk && Tk()
                }
              })
            },
            children: [(0, cj.jsx)(jj.e, {
              name: wk ? "check" : "copy"
            }), " ", Yk(wk ? "general:copied" : "crosshairSettings:copy")]
          }), (0, cj.jsx)(Yj.d, {
            className: "CrosshairPaste",
            domRef: Ak,
            ariaLabel: Yk("crosshairSettings:paste"),
            placeholderText: Yk("crosshairSettings:paste"),
            onValueChange: kk => {
              const Rk = (0, zQ.f)(kk);
              Lk(!Rk && kk.trim().length >= zQ.c), Rk && (jk(Rk), Ak.current.value = "", Ek())
            }
          })]
        }), ck && (0, cj.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Qk,
          "aria-label": Yk("crosshairSettings:copy"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, cj.jsxs)("div", {
          "aria-live": "polite",
          children: [Gk && (0, cj.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Yk("crosshairSettings:pasteInvalid")
          }), Ck && !Gk && (0, cj.jsx)("div", {
            className: "CrosshairShareNote",
            children: Yk("crosshairSettings:applied")
          })]
        })]
      })
    }
    var HQ = jk(39064);
    let ZQ = "sky";

    function oQ() {
      const {
        t: kk
      } = (0, yk.D)(), {
        isTouchScreen: Rk,
        gameState: jk,
        clientEscMenuOptions: Yk
      } = (0, Ek.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Qk = (0, HQ.k)(), [wk, Tk] = (0, rk.useState)(ZQ), ck = kk => {
        ZQ = kk, Tk(kk)
      }, [Uk, Ak] = (0, rk.useState)(!1);
      return (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, cj.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, cj.jsx)(nQ, {
            className: "CrosshairPreviewStage",
            settings: Qk,
            touch: Rk,
            backdrop: wk,
            label: kk("crosshairSettings:preview"),
            children: (0, cj.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, cj.jsx)(dQ, {
                backdrop: wk,
                onChange: ck
              }), (0, cj.jsxs)(Rj._, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ak(!0)
                },
                children: [(0, cj.jsx)(jj.e, {
                  name: "expand"
                }), " ", kk("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, cj.jsx)("div", {
          className: "SettingBox",
          children: (0, cj.jsx)(lQ, {
            settings: Qk,
            touch: Rk,
            backdrop: wk,
            onChange: HQ.d
          })
        }), (0, cj.jsx)(FQ, {
          settings: Qk,
          onChange: HQ.d
        }), Rk && (0, cj.jsx)(eY.c, {
          note: (0, gY.g)(Rk, Yk.touchActionButtons) ? kk("crosshairSettings:touchNote") : void 0
        }), (0, cj.jsx)(QQ, {
          settings: Qk,
          onChange: HQ.d
        }), Uk && (0, cj.jsx)(aQ, {
          settings: Qk,
          touch: Rk,
          backdrop: wk,
          onBackdrop: ck,
          inGame: "inGame" === jk,
          onChange: HQ.d,
          onClose: () => {
            Ak(!1)
          }
        })]
      })
    }
    var tQ = jk(12776),
      XQ = jk(8030),
      xQ = jk(39072),
      JQ = jk(6630),
      NQ = jk(2575),
      vQ = jk(39074),
      fQ = jk(12916),
      iQ = jk(1134);
    const VQ = (0, rk.memo)((function() {
      const {
        clientEscMenuOptions: kk
      } = (0, Ek.p)(["clientEscMenuOptions"]), {
        recording: Rk,
        clipping: jk,
        hasClipBuffer: Yk
      } = (0, Or.i)("replayRecorder"), Qk = (0, Or.h)("connectedGame", (kk => kk.replay)), wk = (0, JQ.k)(), ck = !1 === (0, Tk.i)("canRecordReplays"), yk = !(0, vQ.l)();
      (0, rk.useEffect)((() => {
        Uk.gameBridge.send("setRecorderPrefs", {
          clipping: kk.enableClipping,
          clipSeconds: kk.clipDurationSeconds
        })
      }), [kk.enableClipping, kk.clipDurationSeconds]);
      const Ak = wk || Qk,
        Ck = !Ak && !ck && !yk,
        Lk = Rk || Ck,
        Dk = Ck,
        bk = Dk && jk && !Rk;

      function Bk() {
        Lk && Uk.gameBridge.send("toggleRecording", null)
      }
      return (0, cj.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Rk ? (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsxs)(Rj.T, {
                className: "ReplayViewerCategoryButton",
                onClick: Bk,
                disabled: !Lk,
                children: [(0, cj.jsx)("span", {
                  children: "Stop Recording"
                }), (0, cj.jsx)(NQ.e, {
                  noaAction: "recordGame"
                })]
              }), (0, cj.jsx)(xQ.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, cj.jsxs)(Rj.d, {
              className: "ReplayViewerCategoryButton",
              onClick: Bk,
              disabled: !Lk,
              children: [(0, cj.jsx)("span", {
                children: "Start Recording"
              }), (0, cj.jsx)(NQ.e, {
                noaAction: "recordGame"
              })]
            })
          }), yk && (0, cj.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: fQ.b.appCantSave.text
          }), ck && !yk && (0, cj.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Ak && !Rk && !yk && (0, cj.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, cj.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cj.jsx)(Qj.d, {
            label: "Enable clipping",
            checked: kk.enableClipping,
            disabled: !Dk,
            onClick: function(kk) {
              Dk && Ek.c.setClientEscMenuOptions({
                enableClipping: kk
              })
            },
            className: Yr()({
              SettingBoxDisabled: !Dk
            })
          }), (0, cj.jsx)(Qj.g, {
            name: "Clip duration (seconds)",
            min: iQ.m,
            max: iQ.j,
            step: iQ.c,
            initValue: kk.clipDurationSeconds,
            onChange: function(kk) {
              Ek.c.setClientEscMenuOptions({
                clipDurationSeconds: kk
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Dk || !kk.enableClipping
          })]
        }), (0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsxs)(Rj.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              bk && Uk.gameBridge.send("saveClip", null)
            },
            disabled: !bk,
            children: [(0, cj.jsx)("span", {
              children: "Record clip"
            }), (0, cj.jsx)(NQ.e, {
              noaAction: "recordClip"
            })]
          }), kk.enableClipping && !Yk && Dk && !Rk && (0, cj.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Rk && (0, cj.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsxs)(Rj.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, JQ.h)(!0), Gk.g.close()
            },
            disabled: wk,
            children: [(0, cj.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, cj.jsx)(NQ.e, {
              noaAction: "replayViewerOpen"
            })]
          }), wk && (0, cj.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, cj.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));
    var sQ = jk(5055);
    const uQ = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severities: {
        bug: "minor",
        feedback: null
      },
      text: "",
      game: ""
    };
    let PQ = uQ,
      mQ = null,
      hQ = 0;

    function gQ() {
      var kk;
      const Rk = TR.userContextManager.peekCurrentUserContextOwner();
      return null === Rk ? null : null !== (kk = Rk.signedInAccountId()) && void 0 !== kk ? kk : "guest"
    }

    function eQ(kk, Rk) {
      return kk.kind === Rk.kind && kk.categories.bug === Rk.categories.bug && kk.categories.feedback === Rk.categories.feedback && kk.severities.bug === Rk.severities.bug && kk.severities.feedback === Rk.severities.feedback && kk.text === Rk.text && kk.game === Rk.game
    }

    function WQ() {
      const kk = gQ();
      return null !== kk && null !== mQ && kk !== mQ && MQ(), {
        opened: PQ,
        owner: null !== kk && void 0 !== kk ? kk : mQ,
        confirmedSends: hQ
      }
    }

    function OQ(kk, Rk) {
      PQ = function(kk) {
        let {
          categories: Rk,
          text: jk,
          game: rk
        } = kk;
        return null === Rk.bug && null === Rk.feedback && "" === jk && "" === rk
      }(kk) ? uQ : kk, mQ = null !== Rk && void 0 !== Rk ? Rk : gQ()
    }

    function MQ() {
      PQ = uQ, mQ = null
    }
    const kw = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Rw = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      jw = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      rw = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Yw = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      Qw = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      ww = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Tw = 1048576;

    function yw(kk) {
      return kk.contentTypes.some((kk => kk.startsWith("video/")))
    }

    function Uw(kk) {
      return {
        min: String(kk.minTextLength),
        max: String(kk.maxFiles),
        size: String(Math.floor(kk.maxFileBytes / Tw))
      }
    }
    const Aw = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Cw(kk, Rk) {
      return "attachmentTypeNotAllowed" !== kk || yw(Rk) ? Aw[kk] : "feedback:fileTypeImages"
    }
    var Ew = jk(6111);
    const Gw = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Lw(kk) {
      var Rk;
      const jk = null === (Rk = /\.([a-z0-9]+)$/i.exec(kk.name)) || void 0 === Rk ? void 0 : Rk[1].toLowerCase(),
        rk = "" === kk.type && void 0 !== jk ? Gw[jk] : void 0;
      return void 0 === rk ? kk : new File([kk], kk.name, {
        type: rk,
        lastModified: kk.lastModified
      })
    }

    function Dw(kk, Rk) {
      return kk.contentTypes.some((kk => kk === Rk))
    }

    function bw(kk) {
      let {
        files: Rk,
        onChange: jk,
        limits: Yk,
        disabled: Qk
      } = kk;
      const {
        t: wk
      } = (0, yk.D)(), Tk = (0, rk.useRef)(null), [ck, Uk] = (0, rk.useState)(null), Ak = Uw(Yk);
      return (0, cj.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, cj.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, cj.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [yw(Yk) && wk("feedback:attachHintClips", Ak), !yw(Yk) && wk("feedback:attachHintImages", Ak)]
          }), (0, cj.jsx)("input", {
            ref: Tk,
            type: "file",
            accept: Yk.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: kk => {
              var rk;
              const Qk = Array.from(null !== (rk = kk.target.files) && void 0 !== rk ? rk : []);
              kk.target.value = "";
              const wk = function(kk, Rk, jk) {
                const rk = [...kk];
                let Yk = null;
                for (const Qk of Rk.map(Lw)) {
                  let kk = null;
                  Dw(jk, Qk.type) ? 0 === Qk.size ? kk = "invalid" : Qk.size > jk.maxFileBytes ? kk = "attachmentTooLarge" : rk.length >= jk.maxFiles && (kk = "tooManyAttachments") : kk = "attachmentTypeNotAllowed", null === kk ? rk.push(Qk) : Yk ??= kk
                }
                return {
                  files: rk,
                  refusal: Yk
                }
              }(Rk, Qk, Yk);
              Uk(wk.refusal), jk(wk.files)
            }
          }), (0, cj.jsx)(Rj.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: Qk || Rk.length >= Yk.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Ew.e)(Tk.current)
            },
            children: wk("feedback:attach")
          })]
        }), Rk.length > 0 && (0, cj.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Rk.map(((kk, rk) => {
            return (0, cj.jsxs)(wr.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, cj.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: kk.name
              }), (0, cj.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Yk = kk.size, Yk >= Tw ? `${(Yk/Tw).toFixed(1)} MB` : `${Math.max(1,Math.round(Yk/1024))} KB`)
              }), (0, cj.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": wk("feedback:removeFile", {
                  name: kk.name
                }),
                onClick: () => {
                  Uk(null), jk(Rk.filter(((kk, Rk) => Rk !== rk)))
                },
                children: (0, cj.jsx)(jj.e, {
                  name: "xmark"
                })
              })]
            }, `${rk}:${kk.name}`);
            var Yk
          }))
        }), null !== ck && (0, cj.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: wk(Cw(ck, Yk), Ak)
        })]
      })
    }

    function Bw(kk, Rk, jk) {
      return kk.attachmentsRefused && Rk > 0 ? "feedback:sentWithoutAttachments" : kk.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : ww[jk]
    }

    function Iw(kk) {
      let {
        onSent: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        gameState: Yk
      } = (0, Ek.p)(["gameState"]), Qk = PR(), [wk] = (0, rk.useState)(WQ), {
        opened: Tk
      } = wk, [Uk, Ak] = (0, rk.useState)(Tk.kind), [Ck, Lk] = (0, rk.useState)(Tk.categories), [Dk, Bk] = (0, rk.useState)(Tk.severities), [Ik, dk] = (0, rk.useState)(Tk.text), [lk, Sk] = (0, rk.useState)(Tk.game), [qk, nk] = (0, rk.useState)([]), [Kk, ak] = (0, rk.useState)(!1), [pk, zk] = (0, rk.useState)(null), [Fk, Hk] = (0, rk.useState)(0), Zk = (0, rk.useRef)(!0), tk = (0, rk.useRef)(!1), Xk = (0, rk.useRef)(Tk);
      Xk.current = {
        kind: Uk,
        categories: Ck,
        severities: Dk,
        text: Ik,
        game: lk
      }, (0, rk.useEffect)((() => () => {
        Zk.current = !1, tk.current || function(kk, Rk) {
          Rk.confirmedSends !== hQ && eQ(kk, Rk.opened) || OQ(kk, Rk.owner)
        }(Xk.current, wk)
      }), [wk]);
      const xk = "bug" === Uk,
        Jk = Ck[Uk],
        Nk = Dk[Uk],
        vk = Ik.trim(),
        fk = vk.length >= Qk.minTextLength,
        ik = null !== Jk && fk && !Kk,
        Vk = "inGame" !== Yk,
        sk = !(0, ck.isMobileApp)(),
        uk = Uw(Qk),
        Pk = async () => {
          if (null === Jk || !ik) return;
          ak(!0), zk(null);
          const kk = lk.trim(),
            jk = {
              kind: Uk,
              category: Jk,
              ...null === Nk ? {} : {
                severity: Nk
              },
              text: vk,
              files: qk,
              ...Vk && "" !== kk ? {
                game: kk
              } : {}
            },
            rk = Xk.current;
          let Yk;
          tk.current = !0, OQ(rk, wk.owner);
          try {
            Yk = await WR(jk)
          } catch (ck) {
            console.warn("The feedback form's report threw", ck), Yk = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Yk.ok) return hQ++, eQ(PQ, rk) && MQ(), BY.e.showMessage({
            translationKey: Bw(Yk, qk.length, Uk)
          }), void Rk();
          if (!Zk.current) {
            const kk = "disabled" === Yk.reason ? "feedback:disabled" : function(kk) {
              const Rk = gQ();
              return eQ(PQ, kk) && (null === Rk || null === mQ || Rk === mQ)
            }(rk) ? "feedback:failedKept" : "feedback:failed";
            return void BY.e.showMessage({
              translationKey: kk
            })
          }
          const Tk = function(kk, Rk) {
            switch (kk.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Cw(kk.refusal, Rk);
              default:
                return "feedback:failed"
            }
          }(Yk, Qk);
          tk.current = !1, ak(!1), zk(Tk)
        }, mk = xk ? gk.map((kk => ({
          value: kk,
          label: jk(Rw[kk])
        }))) : ek.map((kk => ({
          value: kk,
          label: jk(jw[kk])
        })));
      return (0, cj.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, cj.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Kk,
          children: (0, cj.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, cj.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, cj.jsx)(sQ.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: jk("feedback:title"),
                options: hk.map((kk => ({
                  value: kk,
                  label: jk(kw[kk])
                }))),
                value: Uk,
                onChange: Ak
              })
            }), (0, cj.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cj.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: jk("feedback:type")
              }), (0, cj.jsx)(er.c, {
                options: mk,
                value: null !== Jk && void 0 !== Jk ? Jk : "",
                placeholder: jk("feedback:chooseType"),
                disabled: Kk,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: kk => {
                  if (xk && "social" === kk.value) return Hk(Fk + 1), void
                  function(kk) {
                    "inGame" === kk ? (Gk.g.openPage(bk.r.LOBBY_LEADERBOARD), BY.e.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : ck.featureFlags.useSocialFeatures ? (Gk.g.openPage(bk.r.SOCIAL), BY.e.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : BY.e.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Yk);
                  Lk(xk ? {
                    ...Ck,
                    bug: kk.value
                  } : {
                    ...Ck,
                    feedback: kk.value
                  })
                }
              }, `${Uk}-${Fk}`)]
            }), (0, cj.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cj.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: jk(rw[Uk])
              }), (0, cj.jsx)(sQ.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: jk(rw[Uk]),
                options: Ok.map((kk => ({
                  value: kk,
                  label: jk(Yw[Uk][kk])
                }))),
                value: Nk,
                onChange: kk => {
                  Bk({
                    ...Dk,
                    [Uk]: kk
                  })
                }
              })]
            }), Vk && (0, cj.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cj.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: jk("general:game")
              }), (0, cj.jsx)(Yj.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Tk.game,
                placeholderText: jk("feedback:gamePlaceholder"),
                ariaLabel: jk("feedback:gamePlaceholder"),
                onValueChange: Sk
              })]
            }), (0, cj.jsx)(Yj.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Qk.maxTextLength,
              defaultValue: Tk.text,
              placeholderText: jk(Qw[Uk]),
              ariaLabel: jk(Qw[Uk]),
              onValueChange: dk
            }), (0, cj.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, cj.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!fk && jk("feedback:tooShort", uk), fk && null === Jk && jk("feedback:chooseTypeToSend")]
              }), (0, cj.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Ik.length} / ${Qk.maxTextLength}`
              })]
            }), sk && (0, cj.jsx)(bw, {
              files: qk,
              onChange: nk,
              limits: Qk,
              disabled: Kk
            }), xk && (0, cj.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: jk("feedback:playerReportNote")
            })]
          })
        }), null !== pk && (0, cj.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: jk(pk, uk)
        }), (0, cj.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, cj.jsx)(Rj.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Pk()
            },
            disabled: !ik,
            loading: Kk,
            children: jk("feedback:send")
          })
        })]
      })
    }

    function dw() {
      const [kk, Rk] = (0, rk.useState)(0);
      return (0, rk.useEffect)((() => {
        ! function() {
          try {
            FR = zR()
          } catch (kk) {
            FR = null, console.warn("The player report's viewport wasn't read", kk)
          }
        }()
      }), []), (0, cj.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, cj.jsx)(Iw, {
          onSent: () => {
            Rk((kk => kk + 1))
          }
        }, kk)
      })
    }
    var lw = jk(4197),
      Sw = jk(4192);

    function qw() {
      Gk.g.close()
    }

    function nw() {
      const [kk, Rk] = (0, rk.useState)([]);
      return (0, rk.useEffect)((() => {
        let kk = !1;
        return (0, lw.c)().then((jk => {
          kk || Rk(jk)
        })).catch((kk => {
          console.warn("Failed to load the update logs", kk)
        })), () => {
          kk = !0
        }
      }), []), (0, cj.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, cj.jsx)("div", {
          className: "UpdateLogsContainer",
          children: kk.map(((kk, Rk) => (0, cj.jsx)(Sw.d, {
            updateLog: kk,
            index: Rk,
            close: qw
          }, Rk)))
        })
      })
    }

    function Kw() {
      return Promise.all([jk.e(110), jk.e(196), jk.e(197), jk.e(142)]).then((() => jk(44752))).then((kk => ({
        default: kk.ShaderPackCategory
      })), (kk => (console.error("Failed to load the shader pack settings", kk), {
        default: aw
      })))
    }

    function aw() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, cj.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: kk("shaderPack:tabLoadFailed")
      })
    }
    const pw = (0, rk.lazy)((() => jk.e(361).then((() => jk(44737))).then((kk => ({
        default: kk.BloxdInformation
      }))))),
      zw = (0, rk.lazy)(Kw);

    function Fw() {
      const kk = new Date,
        Rk = 6 * (kk.getMonth() + kk.getDate()) % bk.G.length;
      return [...bk.G, ...bk.G].slice(Rk, Rk + 6)
    }

    function Hw() {
      const {
        t: kk
      } = (0, yk.D)(), [Rk] = (0, rk.useState)(Fw);
      return (0, cj.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, cj.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cj.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: kk("settingsMenu:unblockedDomainsDescription")
          }), (0, cj.jsx)("div", {
            className: "AlternativeDomainsList",
            children: Rk.map((kk => (0, cj.jsxs)(Rj.d, {
              onClick: () => {
                window.open(`https://${kk}`)
              },
              children: [(0, cj.jsx)(jj.e, {
                name: "arrow-up-right-from-square"
              }), " ", kk]
            }, kk)))
          })]
        })
      })
    }
    const Zw = (0, rk.memo)((function(kk) {
      let {
        tab: Rk,
        inGame: jk,
        minChunkAddDist: Yk,
        setApplySettingsCallback: Qk
      } = kk;
      switch (Rk) {
        case "account":
          return (0, cj.jsx)(hr, {
            inGame: jk
          });
        case "general":
          return (0, cj.jsx)(cY, {
            inGame: jk
          });
        case "audio":
          return (0, cj.jsx)(UY, {});
        case "notifications":
          return (0, cj.jsx)(aY, {});
        case "graphics":
          return (0, cj.jsx)(mY, {
            minChunkAddDist: Yk,
            getValue: zk,
            onChange: tk,
            setApplySettingsCallback: Qk
          });
        case "texturePack":
          return (0, cj.jsx)(XQ.e, {});
        case "ZC":
          return (0, cj.jsx)(rk.Suspense, {
            fallback: (0, cj.jsx)(rj.c, {}),
            children: (0, cj.jsx)(zw, {
              setApplySettingsCallback: Qk
            })
          });
        case "controls":
          return (0, cj.jsx)(hY.d, {});
        case "crosshair":
          return (0, cj.jsx)(oQ, {});
        case "controller":
          return (0, cj.jsx)(tQ.b, {});
        case "updateLog":
          return (0, cj.jsx)(nw, {});
        case "information":
          return (0, cj.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, cj.jsx)("div", {
              className: "SettingBox",
              children: (0, cj.jsx)(rk.Suspense, {
                fallback: null,
                children: (0, cj.jsx)(pw, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, cj.jsx)(Hw, {});
        case "replayViewer":
          return (0, cj.jsx)(VQ, {});
        case "developerTools":
          return (0, cj.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, cj.jsx)(yj, {
              setApplySettingsCallback: Qk
            })
          });
        case "feedback":
          return (0, cj.jsx)(dw, {})
      }
    }));

    function ow(kk) {
      return kk ? "general" : "account"
    }
    const tw = new Map,
      Xw = [2, 2],
      xw = (0, rk.memo)((function(kk) {
        let {
          show: Rk
        } = kk;
        const {
          gameState: jk,
          openSettingsCategory: Yk
        } = (0, Ek.p)(["gameState", "openSettingsCategory"]), {
          userContext: nk
        } = (0, Qk.d)(), {
          t: Kk
        } = (0, yk.D)(), ak = OR(), pk = (0, rk.useContext)(MR.h).tabs, [Fk, Hk] = (0, rk.useState)(null), Zk = (0, rk.useRef)(null), Xk = (0, Tk.i)("minChunkAddDist"), Jk = "inGame" === jk, [vk, fk] = (0, rk.useState)({
          tab: ow(Jk),
          seq: 0
        }), ik = (0, rk.useRef)(0), [sk, uk] = (0, rk.useState)(null), hk = (0, rk.useRef)(sk);
        hk.current = sk;
        const [gk, ek] = (0, rk.useState)(!1), Wk = (0, rk.useRef)(null), Ok = (0, Dk.h)(Ck.h, (0, Ck.d)()), Mk = (kk, Rk, jk) => {
          switch (kk) {
            case "replayViewer":
              return Jk;
            case "developerTools":
              return (0, wk.d)(nk);
            case "texturePack":
              return ck.featureFlags.settings.canChangeTexturePack;
            case "ZC":
              return ck.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return ck.featureFlags.useSocialFeatures || null !== nk.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Ik.siteUsed;
            case "controller":
              return ck.featureFlags.useControllerSupport && (Ok || "controller" === Rk);
            case "feedback":
              return jk;
            default:
              return !0
          }
        }, kR = vk.tab, RR = Object.keys(Sk.e).filter((kk => Mk(kk, kR, ak || gk))), jR = RR.includes(kR) ? kR : ow(Jk), [rR, YR] = (0, rk.useState)(!1);
        if (rR !== Rk && (YR(Rk), ik.current++, Rk)) {
          const kk = Ek.c.get("openSettingsCategory");
          Wk.current = kk, ek(ak);
          const Rk = (0, qk.l)() ? tw.get(Jk) : void 0,
            jk = null !== kk && void 0 !== kk ? kk : Rk;
          fk({
            tab: void 0 !== jk && Mk(jk, jk, ak) ? jk : ow(Jk),
            seq: vk.seq + 1
          }), uk(null)
        }(0, Dk.e)("toggleFullCoordinateOverlay", (() => {
          const kk = zk("showCoordinates") && zk("showChunkCoordinates") && zk("showFPS");
          tk("showCoordinates", !kk), tk("showChunkCoordinates", !kk), tk("showFPS", !kk)
        }));
        const QR = null !== Fk && void 0 !== Fk ? Fk : pk;
        (0, rk.useEffect)((() => {
          if (Rk && null !== QR) return function(kk) {
            if (Nk) return () => {};
            let Rk = null,
              jk = null;
            const rk = () => {
                var kk;
                null !== jk && (clearTimeout(jk), jk = null), null === (kk = Rk) || void 0 === kk || kk.disconnect(), Rk = null
              },
              Yk = () => {
                const Rk = Vk(kk);
                null !== Rk && (Nk = !0, rk(), (0, xk.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: mk(window.location.hostname, Pk(Rk))
                }))
              };
            return jk = setTimeout((() => {
              jk = null, Yk(), Nk || (Rk = new MutationObserver(Yk), Rk.observe(kk, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), rk
          }(QR)
        }), [Rk, QR]), (0, rk.useLayoutEffect)((() => {
          null !== Zk.current && (Zk.current.scrollTop = 0)
        }), [vk.seq]), (0, rk.useEffect)((() => {
          if ((0, Bk.B)(Xk)) return;
          const [kk, Rk] = (0, Ak.c)(), [jk, rk] = (0, dk.d)(Xk), Yk = (0, lk.e)(Xk[0], kk, jk), Qk = (0, lk.e)(Xk[1], Rk, rk);
          Uk.gameBridge.send("setChunkAddDistance", {
            horizontal: Yk,
            vertical: Qk
          })
        }), [Xk]);
        const wR = (0, rk.useCallback)((kk => {
            uk((() => kk))
          }), []),
          TR = (0, rk.useRef)(!1),
          cR = (0, rk.useCallback)((async () => {
            const kk = hk.current;
            if (null !== kk) {
              hk.current = null, uk(null), TR.current = !0;
              try {
                await kk()
              } finally {
                TR.current = !1
              }
            }
          }), []),
          yR = (0, rk.useCallback)((async kk => {
            tw.set(Jk, kk);
            const Rk = ++ik.current;
            kk !== jR && await cR(), Rk === ik.current && fk((Rk => ({
              tab: kk,
              seq: Rk.seq + 1
            })))
          }), [Jk, jR, cR]);
        return (0, rk.useEffect)((() => {
          if (null !== Yk) {
            if (Ek.c.set({
                openSettingsCategory: null
              }), Wk.current === Yk) return Wk.current = null, void tw.set(Jk, Yk);
            yR(Yk)
          }
        }), [Yk, Jk, yR]), (0, rk.useEffect)((() => {
          if (!Rk) return;
          const kk = Gk.g.registerStepBack((() => !!TR.current || null !== hk.current && (cR().then((() => {
            (0, Lk.p)(Gk.g.stack()) === bk.r.SETTINGS && Gk.g.back()
          })), !0)));
          return () => {
            kk(), cR()
          }
        }), [Rk, cR]), Rk ? (0, cj.jsx)(kj.c, {
          tabs: RR.map((kk => ({
            value: kk,
            icon: Sk.e[kk].icon,
            label: Kk(Sk.e[kk].displayName)
          }))),
          value: jR,
          ariaLabel: Kk("general:settings"),
          swipeable: !0,
          tabsRef: Hk,
          tallTabs: !0,
          onChange: kk => {
            yR(kk)
          },
          children: (0, cj.jsx)("div", {
            ref: Zk,
            className: "SettingsMenu",
            children: (0, cj.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, cj.jsx)(Zw, {
                tab: jR,
                inGame: Jk,
                minChunkAddDist: null !== Xk && void 0 !== Xk ? Xk : Xw,
                setApplySettingsCallback: wR
              }, jR), null !== sk && (0, cj.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, cj.jsx)(Rj.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    cR()
                  },
                  children: Kk("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Jw = jk(4899);

    function Nw() {
      const {
        userContext: kk
      } = (0, Qk.d)(), [Rk] = (0, rk.useState)(Jw.k);
      return (0, cj.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, cj.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, cj.jsx)("div", {
          className: Yr()("CharacterCustomisationLoadingFigure", {
            CharacterCustomisationLoadingJsCanvas: Rk
          }),
          children: (0, cj.jsx)(Jw.d, {
            outfit: kk.getPlayerCosmetics()
          })
        })]
      })
    }
    var vw = jk(4927),
      fw = jk(3282),
      iw = jk(5323);
    const Vw = (0, rk.lazy)((() => (0, vw.c)((kk => kk.loadCharacterCustomisationUI()), (kk => kk.CharacterCustomisationUI)))),
      sw = "openCustomisationTab";

    function uw() {
      const {
        t: kk
      } = (0, yk.D)(), {
        userContext: Rk
      } = (0, Qk.d)(), jk = (0, kj.e)(), {
        pageTabs: Yk
      } = (0, rk.useContext)(MR.h), wk = (0, cj.jsxs)(Lj.LinkPreserveSearch, {
        className: "CharCustomisationViewProfile",
        to: (0, Dj.m)({
          name: Rk.getPlayerName()
        }),
        onClick: () => {
          Gk.g.close()
        },
        children: [(0, cj.jsx)(jj.e, {
          name: "arrow-up-right-from-square"
        }), " ", kk("profileCard:viewProfile")]
      });
      return "sideways" !== jk || Yk ? wk : (0, cj.jsx)(MR.g, {
        children: wk
      })
    }

    function Pw(kk) {
      var Rk, jk, Yk;
      let {
        show: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), {
        userContext: ck
      } = (0, Qk.d)(), Uk = (0, mj.usePurchasesAllowed)(), Ak = (0, rk.useRef)(null);
      var Ck, Ek;
      ck !== TR.NULL_USER_CONTEXT && (null === (Rk = Ak.current) || void 0 === Rk ? void 0 : Rk.whamm) !== ck.whamm && (Ak.current = {
        whamm: ck.whamm,
        mountKey: (null !== (Ck = null === (Ek = Ak.current) || void 0 === Ek ? void 0 : Ek.mountKey) && void 0 !== Ck ? Ck : -1) + 1
      });
      const [Gk, Lk] = (0, rk.useState)("characters"), [Bk, Ik] = (0, rk.useState)({
        tab: "characters",
        seq: 0
      }), dk = kk => {
        Ik((Rk => ({
          tab: kk,
          seq: Rk.seq + 1
        })))
      };
      (0, Dk.e)(sw, dk);
      const lk = null !== (0, iw.l)(),
        Sk = ck.getOwnedCosmeticPacks(),
        qk = bk.ec.filter((kk => "pet" === kk || "aura" === kk || "hands" === kk || "walk" === kk ? lk || (0, fw.r)(kk).some((Rk => Rk !== `${kk}_none` && (0, fw.F)(kk, Rk, Sk))) : "cape" !== kk && "nameColour" !== kk || ((0, Sj.d)(ck.getPlayerRanks()) || Uk || "cape" === kk && (0, fw.r)(kk).some((Rk => !(0, fw.w)(kk, Rk) && (0, fw.F)(kk, Rk, Sk)))))).join(),
        nk = (0, rk.useMemo)((() => qk.split(",")), [qk]);
      return wk ? (0, cj.jsx)(kj.c, {
        tabs: nk.map((kk => ({
          value: kk,
          icon: bk.S[kk],
          label: Tk(bk.T[kk])
        }))),
        value: Gk,
        ariaLabel: Tk("general:customize"),
        reselectable: !0,
        onChange: dk,
        children: (0, cj.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, cj.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, YY.i)() && (0, cj.jsx)(uw, {}), (0, cj.jsx)(rk.Suspense, {
              fallback: (0, cj.jsx)(Nw, {}),
              children: (0, cj.jsx)(Vw, {
                sections: nk,
                jump: Bk,
                onSectionShown: Lk
              }, null !== (jk = null === (Yk = Ak.current) || void 0 === Yk ? void 0 : Yk.mountKey) && void 0 !== jk ? jk : 0)
            })]
          })
        })
      }) : null
    }
    var mw = jk(39079),
      hw = jk(6988),
      gw = jk(6430),
      ew = jk(6523),
      Ww = jk(12647),
      Ow = jk(39084),
      Mw = jk(39092),
      kT = jk(2757),
      RT = jk(7920);

    function jT(kk) {
      let {
        item: Rk,
        size: jk
      } = kk;
      const {
        image: rk,
        schematicId: Yk,
        imageColour: Qk
      } = Rk;
      if (Yk) return (0, cj.jsx)("div", {
        className: "ShopSchematic",
        style: jk && {
          width: `${jk.width}rem`,
          height: `${jk.height}rem`
        },
        children: (0, cj.jsx)(RT.b, {
          game: {
            schematicId: Yk
          }
        })
      });
      var wk, Tk, ck;
      if ((0, kT.g)(rk)) return jk ? (0, cj.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${jk.width}rem`,
          height: "0",
          minHeight: `${jk.height}rem`
        },
        children: (0, cj.jsx)(kT.c, {
          itemName: rk,
          amount: null !== (wk = Rk.amount) && void 0 !== wk ? wk : 0,
          amountFontSize: jk.height / 4 + "rem",
          enchantmentTier: null === (Tk = Rk.enchant) || void 0 === Tk ? void 0 : Tk.tier
        })
      }) : (0, cj.jsx)(kT.c, {
        itemName: rk,
        amount: 0,
        enchantmentTier: null === (ck = Rk.enchant) || void 0 === ck ? void 0 : ck.tier
      });
      const yk = rk.slice(-4);
      return ".jpg" === yk || ".png" === yk ? (0, cj.jsx)(rT, {
        image: rk,
        width: null === jk || void 0 === jk ? void 0 : jk.width
      }) : (0, cj.jsx)(jj.e, {
        name: rk,
        className: "SelectedItemImage",
        style: {
          color: Qk
        }
      })
    }

    function rT(kk) {
      let {
        image: Rk,
        width: jk
      } = kk;
      const {
        gameNameWithVariation: rk
      } = (0, Or.i)("connectedGame"), Yk = Rk.endsWith(".jpg");
      return (0, cj.jsx)("img", {
        className: Yr()({
          ShopPixelImage: !Yk
        }),
        style: void 0 === jk ? void 0 : {
          width: `${Yk?1.6*jk:jk}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,lj.Tb)(rk)}/${Rk}`,
        alt: Rk,
        draggable: !1
      })
    }
    var YT = jk(2852),
      QT = jk(38920),
      wT = jk(2571),
      TT = jk(39100),
      cT = jk(1591),
      yT = jk(2293),
      UT = jk(12764),
      AT = jk(4330),
      CT = jk(4334),
      ET = jk(39109);
    const GT = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function LT(kk) {
      for (const {
          threshold: Rk,
          suffix: jk
        }
        of GT)
        if (kk >= Rk) {
          const rk = kk / Rk;
          return rk >= 100 ? `${Math.floor(rk)}${jk}` : rk >= 10 ? `${rk.toFixed(1).replace(/\.0$/,"")}${jk}` : `${rk.toFixed(2).replace(/\.?0+$/,"")}${jk}`
        } return String(kk)
    }
    const DT = {
        normal: "0.8em",
        big: "1em"
      },
      bT = (0, rk.memo)((function(kk) {
        let {
          item: Rk,
          amount: jk = 0,
          size: rk = "normal",
          tier: Yk = null
        } = kk;
        return (0, cj.jsx)("div", {
          className: Yr()("SmpSlot", `SmpSlot-${rk}`),
          children: Rk && (0, cj.jsx)(kT.c, {
            itemName: Rk,
            amount: jk > 1 ? jk : 0,
            amountFontSize: DT[rk],
            enchantmentTier: Yk
          })
        })
      }));

    function BT(kk) {
      let {
        enchant: Rk
      } = kk;
      const jk = Rk ? (0, Ow.k)(Rk.enchantments) : [];
      return 0 === jk.length ? null : (0, cj.jsx)("small", {
        className: "SmpEnchantments",
        children: jk.map((kk => {
          let [jk, rk] = kk;
          return (0, cj.jsxs)("span", {
            children: [(0, cj.jsx)(wT.e, {
              text: [{
                icon: (0, Ow.f)(jk, null === Rk || void 0 === Rk ? void 0 : Rk.enchantmentData)
              }]
            }), (0, Ow.h)(jk, rk)]
          }, jk)
        }))
      })
    }

    function IT(kk) {
      let {
        amount: Rk,
        exact: jk = !1,
        className: rk
      } = kk;
      return (0, cj.jsxs)("span", {
        className: Yr()("SmpGold", rk),
        children: [(0, cj.jsx)("span", {
          className: "SmpCoin",
          children: (0, cj.jsx)(kT.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), jk ? Rk.toLocaleString("en-US") : LT(Rk)]
      })
    }

    function dT(kk) {
      let {
        className: Rk,
        children: jk
      } = kk;
      return (0, cj.jsx)(wr.b, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: Rk,
        children: jk
      })
    }

    function lT(kk) {
      let {
        className: Rk,
        children: jk,
        ...rk
      } = kk;
      return (0, cj.jsx)(wr.b, {
        ...rk,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: Rk,
        children: jk
      })
    }

    function ST(kk) {
      let {
        count: Rk = 5,
        grid: jk = !1
      } = kk;
      return (0, cj.jsx)("div", {
        className: jk ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Rk
        }, ((kk, Rk) => (0, cj.jsxs)(dT, {
          className: Yr()(jk ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, cj.jsx)("div", {
            className: Yr()("SmpSlot", jk ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, cj.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, cj.jsx)("b", {}), (0, cj.jsx)("small", {})]
          }), (0, cj.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Rk)))
      })
    }

    function qT(kk) {
      let {
        title: Rk,
        children: jk
      } = kk;
      return (0, cj.jsxs)(wr.b, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, cj.jsx)("b", {
          children: Rk
        }), jk && (0, cj.jsx)("small", {
          children: jk
        })]
      })
    }

    function nT(kk) {
      let {
        entry: Rk
      } = kk;
      return (0, cj.jsx)(qT, {
        title: (0, cj.jsx)(wT.e, {
          text: Rk.item.customTitle
        }),
        children: (0, cj.jsx)(wT.e, {
          text: Rk.item.description
        })
      })
    }

    function KT(kk) {
      return 0 === kk.options.length ? null : (0, cj.jsx)(sQ.c, {
        ...kk,
        className: Yr()("SmpChoice", kk.className),
        reselectable: !0
      })
    }

    function aT() {
      return (0, cj.jsx)("span", {
        className: "SmpLoader",
        children: (0, cj.jsx)(rj.c, {})
      })
    }

    function pT(kk) {
      let {
        value: Rk,
        onChange: jk,
        min: Yk = 1,
        max: Qk,
        step: wk = 1,
        label: Tk
      } = kk;
      const ck = (0, rk.useRef)(null),
        yk = (0, rk.useRef)(Rk);
      yk.current = Rk;
      const [Uk, Ak] = (0, rk.useState)(null), Ck = kk => Math.max(Yk, Math.min(Qk, Math.floor(kk))), Ek = kk => {
        const Rk = yk.current,
          rk = "function" === typeof wk ? wk(Rk, kk) : wk,
          Yk = Ck(Rk + rk * kk);
        yk.current = Yk, jk(Yk)
      };
      (0, rk.useEffect)((() => {
        if (null === Uk) return;
        let kk;
        const Rk = () => {
            Ak(null)
          },
          jk = setTimeout((() => {
            kk = setInterval((() => {
              Ek(Uk);
              const kk = yk.current;
              (Uk > 0 ? kk >= Qk : kk <= Yk) && Rk()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Rk), window.addEventListener("pointercancel", Rk), window.addEventListener("blur", Rk), () => {
          clearTimeout(jk), clearInterval(kk), window.removeEventListener("pointerup", Rk), window.removeEventListener("pointercancel", Rk), window.removeEventListener("blur", Rk)
        }
      }), [Uk]), (0, rk.useEffect)((() => {
        const kk = ck.current;
        kk && document.activeElement !== kk && kk.value !== String(Rk) && (kk.value = String(Rk))
      }), [Rk]), (0, rk.useEffect)((() => {
        const kk = ck.current;
        if (!kk) return;
        const Rk = () => {
          kk.value = String(yk.current)
        };
        return kk.addEventListener("blur", Rk), () => {
          kk.removeEventListener("blur", Rk)
        }
      }), []);
      const Gk = kk => (0, cj.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${kk>0?"More":"Less"} ${Tk}`,
        disabled: kk > 0 ? Rk >= Qk : Rk <= Yk,
        onPointerDown: Rk => {
          0 === Rk.button && (Ek(kk), Ak(kk))
        },
        onKeyDown: Rk => {
          "Enter" !== Rk.key && " " !== Rk.key || Ek(kk)
        },
        onContextMenu: kk => {
          kk.preventDefault()
        },
        children: kk > 0 ? "+" : "\u2212"
      });
      return (0, cj.jsxs)("div", {
        className: "SmpStepper",
        children: [Gk(-1), (0, cj.jsx)(Yj.d, {
          className: "SmpStepperInput",
          domRef: ck,
          defaultValue: String(Rk),
          ariaLabel: Tk,
          type: "text",
          blurOnEnter: !0,
          onValueChange: kk => {
            const Rk = kk.replace(/[^\d]/g, "");
            ck.current && Rk !== kk && (ck.current.value = Rk), "" !== Rk && jk(Ck(Number(Rk)))
          }
        }), Gk(1)]
      })
    }

    function zT(kk) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, kk))) - 1))
    }
    var FT = jk(39112),
      HT = jk(791);
    const ZT = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    HT.x, lj.Sc.length;
    new Map;
    var oT = jk(6308);

    function tT(kk, Rk) {
      var jk;
      return Rk && (null === (jk = kk[Rk]) || void 0 === jk ? void 0 : jk.smp) || null
    }

    function XT(kk, Rk) {
      const jk = [];
      for (const Yk of (0, ET.n)(kk)) {
        var rk;
        const Qk = kk[Yk];
        (null === (rk = Qk.smp) || void 0 === rk ? void 0 : rk.kind) === Rk && jk.push({
          key: Yk,
          item: Qk,
          meta: Qk.smp
        })
      }
      return jk
    }

    function xT(kk, Rk) {
      var jk;
      return null !== (jk = XT(kk, Rk)[0]) && void 0 !== jk ? jk : null
    }
    const JT = "50% 0% 50% 0%",
      NT = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function vT(kk) {
      const Rk = kk - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: jk,
          suffix: rk
        }
        of NT)
        if (Rk >= jk) return `${Math.floor(Rk/jk)}${rk}`;
      return "<1s"
    }

    function fT(kk) {
      const Rk = kk.map(Ww.e),
        jk = [];
      return Rk.forEach(((kk, rk) => {
        const Yk = function(kk) {
            const Rk = kk.match(/\d+/);
            return Rk ? Number(Rk[0]) : 0
          }(kk),
          Qk = rk === Rk.length - 1;
        (Qk || 1 === Yk || 10 === Yk || 100 === Yk) && jk.push({
          label: kk,
          quantity: Yk,
          isAll: Qk
        })
      })), jk
    }
    let iT = null;

    function VT(kk, Rk) {
      const jk = Rk.trim().toLowerCase();
      if (!jk) return [];
      const rk = kk => {
          if (kk === jk) return 0;
          if (kk.startsWith(jk)) return 1;
          const Rk = kk.indexOf(jk);
          return -1 === Rk ? -1 : 2 + Rk
        },
        Yk = [];
      for (const Tk of kk) {
        const kk = [rk(Tk.lowerLabel), rk(Tk.lowerName)].filter((kk => -1 !== kk));
        kk.length && Yk.push({
          item: Tk,
          rank: Math.min(...kk)
        })
      }
      if (Yk.length > 0) return Yk.sort(((kk, Rk) => kk.rank - Rk.rank)).map((kk => kk.item));
      const Qk = [...jk],
        wk = kk => {
          let Rk = 0;
          for (const jk of Qk) {
            if (Rk = kk.indexOf(jk, Rk), -1 === Rk) return !1;
            Rk++
          }
          return !0
        };
      return kk.filter((kk => wk(kk.lowerLabel) || wk(kk.lowerName)))
    }

    function sT(kk, Rk) {
      var jk;
      return null !== (jk = null === kk || void 0 === kk ? void 0 : kk[Rk]) && void 0 !== jk ? jk : Rk
    }

    function uT(kk, Rk) {
      const jk = kk.userInput;
      return void 0 !== Rk && "dropdown" === (null === jk || void 0 === jk ? void 0 : jk.type) && jk.dropdownOptions.map(Ww.e).includes(Rk) ? Rk : function(kk) {
        const Rk = kk.userInput;
        if ("dropdown" !== (null === Rk || void 0 === Rk ? void 0 : Rk.type) || 0 === Rk.dropdownOptions.length) return null;
        const jk = Rk.dropdownOptions.map(Ww.e);
        return Rk.initialValue && jk.includes(Rk.initialValue) ? Rk.initialValue : jk[jk.length - 1]
      }(kk)
    }

    function PT(kk) {
      return void 0 === kk ? "" : JSON.stringify(kk)
    }
    const mT = (0, rk.createContext)(null);

    function hT() {
      return (0, rk.useContext)(mT)
    }
    var gT = jk(5497);
    const eT = (0, rk.memo)((function(kk) {
        let {
          name: Rk,
          label: jk,
          onPick: rk
        } = kk;
        return (0, cj.jsxs)(lT, {
          className: "SmpCatalogueTile",
          title: jk,
          onClick: () => {
            rk(Rk)
          },
          children: [(0, cj.jsx)(bT, {
            item: Rk,
            size: "big"
          }), (0, cj.jsx)("span", {
            children: jk
          })]
        })
      })),
      WT = (0, rk.memo)((function(kk) {
        let {
          items: Rk,
          query: jk,
          onPick: Yk
        } = kk;
        const {
          t: Qk
        } = (0, yk.D)(), [wk, Tk] = (0, rk.useState)(new Set), ck = (0, rk.useMemo)((() => function(kk) {
          const Rk = new Map;
          for (const jk of kk) {
            let kk = Rk.get(jk.category);
            kk || (kk = [], Rk.set(jk.category, kk)), kk.push(jk)
          }
          return [...ZT, "other"].filter((kk => Rk.has(kk))).map((kk => ({
            category: kk,
            items: Rk.get(kk)
          })))
        }(Rk)), [Rk]), Uk = (0, rk.useMemo)((() => VT(Rk, jk).slice(0, 60)), [Rk, jk]);
        return jk.trim() ? 0 === Uk.length ? (0, cj.jsx)(qT, {
          title: Qk("smpShop:noItemsFound", {
            query: jk.trim()
          }),
          children: Qk("smpShop:tryShorterName")
        }) : (0, cj.jsx)(gT.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: JT,
          observerUpdateDeps: [jk],
          children: Uk.map((kk => (0, cj.jsx)(eT, {
            name: kk.name,
            label: kk.label,
            onPick: Yk
          }, kk.name)))
        }) : (0, cj.jsx)(cj.Fragment, {
          children: ck.map((kk => {
            let {
              category: Rk,
              items: jk
            } = kk;
            const rk = wk.has(Rk) || jk.length <= 48,
              ck = rk ? jk : jk.slice(0, 48);
            return (0, cj.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, cj.jsxs)("h4", {
                children: [Qk("other" === Rk ? "smpShop:otherItems" : `creativeInventory:${Rk}`), !rk && (0, cj.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Tk(new Set([...wk, Rk]))
                  },
                  children: Qk("smpShop:showAll", {
                    count: jk.length
                  })
                })]
              }), (0, cj.jsx)(gT.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: JT,
                observerUpdateDeps: [rk],
                children: ck.map((kk => (0, cj.jsx)(eT, {
                  name: kk.name,
                  label: kk.label,
                  onPick: Yk
                }, kk.name)))
              })]
            }, Rk)
          }))
        })
      }));

    function OT(kk, Rk) {
      const {
        searched: jk,
        shown: Yk,
        searchFor: Qk,
        loading: wk
      } = function(kk, Rk) {
        var jk;
        const Yk = hT(),
          [Qk, wk] = (0, rk.useState)(void 0),
          Tk = (0, rk.useRef)(void 0),
          ck = (0, rk.useRef)(0),
          yk = (0, rk.useRef)(void 0),
          Uk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.meta.item) && void 0 !== jk ? jk : null,
          Ak = !!kk && Yk.isPending(kk.key);
        (0, rk.useEffect)((() => {
          if (!kk || Ak || !Rk || void 0 === Qk || Qk === Uk) return;
          const jk = Qk === Tk.current && Yk.gaveUpAt(kk.key) > ck.current && yk.current !== Qk;
          (Qk !== Tk.current || jk) && Yk.act(kk.key, null !== Qk && void 0 !== Qk ? Qk : "*", jk) && (jk && (yk.current = Qk), Tk.current = Qk, ck.current = Date.now())
        }), [kk, Ak, Rk, Qk, Uk, Yk]);
        const Ck = (0, rk.useCallback)((kk => {
            Tk.current = void 0, yk.current = void 0, wk(kk)
          }), []),
          Ek = void 0 !== Qk && Qk !== Uk && (Ak || Tk.current !== Qk);
        return {
          searched: Uk,
          shown: Ek ? Qk : Uk,
          searchFor: Ck,
          loading: Ek || Ak || null !== Uk && !Rk
        }
      }(kk, Rk), Tk = (0, rk.useMemo)((() => function() {
        var kk;
        let Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Yk = `${(0,oT.j)()}\x1f${Rk.join("\x1e")}\x1f${jk.join("\x1e")}\x1f${JSON.stringify(rk)}`;
        if ((null === (kk = iT) || void 0 === kk ? void 0 : kk.key) === Yk) return iT.items;
        const Qk = new Set(jk),
          wk = new Set,
          Tk = [],
          ck = (kk, Rk) => {
            var jk;
            if (!kk || wk.has(kk) || Qk.has(kk)) return;
            wk.add(kk);
            const Yk = null !== (jk = rk[kk]) && void 0 !== jk ? jk : kk;
            Tk.push({
              name: kk,
              label: Yk,
              lowerLabel: Yk.toLowerCase(),
              lowerName: kk.toLowerCase(),
              category: Rk
            })
          };
        for (const Uk of (0, FT.creativeItemIds)()) {
          var yk;
          (0, FT.itemIsDisabled)(Uk, !0, !0, !1) || (0, FT.showOnlyInCreativeSearch)(Uk) || ck((0, oT.f)(Uk), null !== (yk = (0, FT.creativeCategoryOf)(Uk)) && void 0 !== yk ? yk : "other")
        }
        for (const Uk of Rk) ck(Uk, "other");
        return iT = {
          key: Yk,
          items: Tk
        }, Tk
      }(null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names)), [null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names]), [ck, yk] = (0, rk.useState)(""), [Uk, Ak] = (0, rk.useState)(0), [Ck, Ek] = (0, rk.useState)("recent"), Gk = (0, rk.useCallback)((kk => {
        yk(""), Ak((kk => kk + 1)), Qk(kk)
      }), [Qk]), Lk = "browse" === Ck || "" !== ck.trim();
      return {
        searched: jk,
        shown: Yk,
        searchFor: Qk,
        loading: wk,
        catalogue: Tk,
        names: null === kk || void 0 === kk ? void 0 : kk.meta.names,
        query: ck,
        setQuery: yk,
        searchBoxKey: Uk,
        pickItem: Gk,
        setView: Ek,
        browsing: Lk
      }
    }

    function MT(kk) {
      let {
        browser: Rk,
        children: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)(), Yk = hT();
      return (0, cj.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, cj.jsx)("div", {
          className: "SmpSearch",
          children: (0, cj.jsx)(Yj.d, {
            className: "SmpSearchInput",
            placeholderText: rk("smpShop:searchPlaceholder"),
            defaultValue: Rk.query,
            onValueChange: kk => {
              Rk.setQuery(kk), Rk.searched && kk.trim() && Rk.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const kk = VT(Rk.catalogue, Rk.query)[0];
              kk ? Rk.pickItem(kk.name) : Rk.query.trim() && Yk.notify(rk("smpShop:noItemsFound", {
                query: Rk.query.trim()
              }))
            }
          }, Rk.searchBoxKey)
        }), jk]
      })
    }

    function kc(kk) {
      let {
        browser: Rk,
        recentLabel: jk,
        children: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, cj.jsx)(KT, {
          options: [{
            value: "recent",
            label: jk
          }, {
            value: "browse",
            label: Yk("smpShop:browseItems")
          }],
          value: Rk.browsing ? "browse" : "recent",
          onChange: Rk.setView,
          ariaLabel: Yk("smpShop:show")
        }), !Rk.browsing && rk]
      })
    }

    function Rc(kk) {
      let {
        item: Rk,
        names: jk,
        summary: rk,
        onBack: Yk,
        children: Qk
      } = kk;
      const {
        t: wk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, cj.jsx)(Rj.c, {
          className: "SmpBackButton",
          onClick: Yk,
          children: wk("general:back")
        }), (0, cj.jsx)(bT, {
          item: Rk,
          size: "big"
        }), (0, cj.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, cj.jsx)("b", {
            children: sT(jk, Rk)
          }), rk && (0, cj.jsx)("small", {
            children: rk
          })]
        }), Qk]
      })
    }

    function jc(kk) {
      let {
        browser: Rk,
        className: jk,
        action: rk,
        above: Yk,
        list: Qk,
        summary: wk,
        recentLabel: Tk,
        listControls: ck,
        onBack: yk
      } = kk;
      return (0, cj.jsxs)("div", {
        className: Yr()("SmpScreen", jk),
        children: [(0, cj.jsx)(MT, {
          browser: Rk,
          children: rk
        }), Rk.shown && (0, cj.jsx)(Rc, {
          item: Rk.shown,
          names: Rk.names,
          summary: !Rk.loading && wk,
          onBack: () => {
            null === yk || void 0 === yk || yk(), Rk.searchFor(null)
          },
          children: ck
        }), Yk, Rk.shown ? Qk : (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(kc, {
            browser: Rk,
            recentLabel: Tk,
            children: ck
          }), Rk.browsing ? (0, cj.jsx)(WT, {
            items: Rk.catalogue,
            query: Rk.query,
            onPick: Rk.pickItem
          }) : Qk]
        })]
      })
    }

    function rc(kk, Rk) {
      const jk = kk.map((kk => {
        let {
          meta: Rk
        } = kk;
        return Rk.pricePerItem
      }));
      return "min" === Rk ? Math.min(...jk) : Math.max(...jk)
    }
    var Yc = jk(10076);
    const Qc = (0, rk.memo)((function(kk) {
      var Rk, jk, rk;
      const {
        t: Yk
      } = (0, yk.D)(), Qk = null === kk.seller, wk = kk.quantity * kk.pricePerItem;
      return (0, cj.jsxs)(dT, {
        className: kk.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, cj.jsx)(bT, {
          item: kk.item,
          amount: kk.quantity,
          size: kk.grid ? "big" : "normal",
          tier: null !== (Rk = null === (jk = kk.enchant) || void 0 === jk ? void 0 : jk.tier) && void 0 !== Rk ? Rk : null
        }), (0, cj.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cj.jsx)("b", {
            children: (0, cj.jsx)(wT.e, {
              text: null !== (rk = kk.title) && void 0 !== rk ? rk : `${kk.quantity}x ${kk.item}`
            })
          }), (0, cj.jsx)(BT, {
            enchant: kk.enchant
          }), (0, cj.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, cj.jsx)("span", {
              children: Qk ? Yk("smpShop:you") : (0, cj.jsx)(wT.e, {
                text: [{
                  entityName: kk.seller
                }]
              })
            }), (0, cj.jsx)("span", {
              children: Yk("smpShop:timeLeft", {
                time: vT(kk.expiresAt)
              })
            })]
          })]
        }), (0, cj.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, cj.jsx)(IT, {
            amount: kk.pricePerItem
          }), (0, cj.jsx)("small", {
            children: Yk("smpShop:each")
          })]
        }), (0, cj.jsx)(Rj.d, {
          className: "SmpBuyButton",
          disabled: Qk || !kk.canAfford && !kk.busy,
          loading: kk.busy,
          onClick: () => {
            kk.onBuy(kk.itemKey)
          },
          children: Qk ? Yk("smpShop:yours") : (0, cj.jsx)(IT, {
            amount: wk
          })
        })]
      })
    }));

    function wc(kk) {
      let {
        view: Rk,
        onChange: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, cj.jsx)(sQ.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: rk("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, cj.jsx)(jj.e, {
            name: "list"
          }),
          ariaLabel: rk("smpShop:listView")
        }, {
          value: "grid",
          label: (0, cj.jsx)(jj.e, {
            name: "grid-2"
          }),
          ariaLabel: rk("smpShop:gridView")
        }],
        value: Rk,
        onChange: jk
      })
    }

    function Tc(kk) {
      let {
        entries: Rk,
        view: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)(), Yk = hT(), Qk = "grid" === jk;
      return (0, cj.jsxs)(cj.Fragment, {
        children: [!Qk && (0, cj.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, cj.jsx)("span", {}), (0, cj.jsx)("span", {
            children: rk("smpShop:columnItem")
          }), (0, cj.jsx)("span", {
            children: rk("smpShop:columnPriceEach")
          }), (0, cj.jsx)("span", {
            children: rk("smpShop:columnTotal")
          })]
        }), (0, cj.jsx)(gT.e, {
          lazyLoadedClassName: Qk ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: JT,
          observerUpdateDeps: [Rk.length],
          children: Rk.map((kk => {
            let {
              key: Rk,
              item: jk,
              meta: rk
            } = kk;
            const wk = rk.quantity * rk.pricePerItem;
            return (0, cj.jsx)(Qc, {
              itemKey: Rk,
              item: rk.item,
              title: jk.customTitle,
              quantity: rk.quantity,
              pricePerItem: rk.pricePerItem,
              seller: rk.seller,
              expiresAt: rk.expiresAt,
              enchant: jk.enchant,
              busy: Yk.isPending(Rk) || null !== rk.seller && !1 === jk.canBuy,
              canAfford: Yk.canAfford(jk, wk),
              grid: Qk,
              onBuy: Yk.act
            }, Rk)
          }))
        }, jk)]
      })
    }
    const cc = [1, 10, 100],
      yc = [1, 10, 100, 999];

    function Uc(kk) {
      var Rk, jk, Yk, Qk, wk, Tk, ck, Uk, Ak, Ck;
      const {
        t: Ek
      } = (0, yk.D)(), Gk = hT(), {
        creator: Lk,
        mode: Dk
      } = kk, [bk, Bk] = (0, rk.useState)(null !== (Rk = null === Lk || void 0 === Lk ? void 0 : Lk.meta.item) && void 0 !== Rk ? Rk : null), [Ik, dk] = (0, rk.useState)(1), [lk, Sk] = (0, rk.useState)(0), [qk, nk] = (0, rk.useState)(""), [Kk, ak] = (0, rk.useState)(0), pk = (0, rk.useRef)(bk), zk = (0, rk.useRef)(!1), [Fk, Hk] = (0, rk.useState)(!1), Zk = null !== (jk = null === Lk || void 0 === Lk ? void 0 : Lk.meta.item) && void 0 !== jk ? jk : null, tk = null !== (Yk = null === Lk || void 0 === Lk ? void 0 : Lk.meta.owned) && void 0 !== Yk ? Yk : 0;
      (0, rk.useEffect)((() => {
        kk.searching || null === Zk || Zk === pk.current || (pk.current = Zk, zk.current = !1, Bk(Zk), Sk(0), dk("list" === Dk ? Math.max(1, tk) : 1))
      }), [Zk, kk.searching]);
      const Xk = !!Lk && !!bk && Lk.meta.item === bk,
        xk = Xk ? Lk.meta.owned : null !== (Qk = null === (wk = kk.inventory) || void 0 === wk || null === (Tk = wk.find((kk => kk.item === bk))) || void 0 === Tk ? void 0 : Tk.quantity) && void 0 !== Qk ? Qk : 0,
        Jk = "list" === Dk ? Math.max(1, xk) : 45954,
        Nk = null !== (ck = kk.prices[0]) && void 0 !== ck ? ck : null,
        vk = kk.prices.length ? Math.round(kk.prices.reduce(((kk, Rk) => kk + Rk), 0) / kk.prices.length) : null,
        fk = null === (Uk = kk.inventory) || void 0 === Uk || null === (Ak = Uk.find((kk => kk.item === bk))) || void 0 === Ak ? void 0 : Ak.sellPrice;
      (0, rk.useEffect)((() => {
        var kk;
        Xk && (dk((kk => "list" === Dk ? Math.min(Math.max(1, kk), Math.max(1, xk)) : kk)), zk.current || Sk(null !== (kk = null !== Nk && void 0 !== Nk ? Nk : vk) && void 0 !== kk ? kk : Math.max(1, null !== fk && void 0 !== fk ? fk : 1)))
      }), [Xk, xk, bk, Nk, vk]);
      const ik = kk => {
          zk.current = !0, Sk(kk)
        },
        Vk = Rk => {
          var jk, rk, Yk;
          pk.current = Rk, zk.current = !1, Hk(!1), nk(""), ak((kk => kk + 1)), Bk(Rk), Sk(0), dk("list" === Dk && null !== (jk = null === (rk = kk.inventory) || void 0 === rk || null === (Yk = rk.find((kk => kk.item === Rk))) || void 0 === Yk ? void 0 : Yk.quantity) && void 0 !== jk ? jk : 1), (null === Lk || void 0 === Lk ? void 0 : Lk.meta.item) !== Rk && kk.onPickItem(Rk)
        },
        sk = Ik * lk,
        uk = "list" === Dk && null !== Lk && void 0 !== Lk && Lk.meta.fee ? function(kk, Rk) {
          const jk = Math.max(0, Rk - kk.taxFreeAllowance);
          return Math.ceil(Math.round(jk * kk.rate * 1e6) / 1e6)
        }(Lk.meta.fee, sk) : 0,
        Pk = !!Lk && Gk.isPending(Lk.key),
        mk = Xk && !kk.searching && Ik >= 1 && lk >= 1 && ("order" === Dk || xk >= Ik) && !Pk,
        hk = !!bk && !Xk && !kk.searching && Ik >= 1 && lk >= 1,
        gk = () => {
          mk ? Gk.act(Lk.key, `${Ik}|${lk}`) : hk && (kk.onPickItem(bk), Hk(!0))
        };
      (0, rk.useEffect)((() => {
        Fk && Xk && !kk.searching && (Hk(!1), gk())
      }), [Fk, Xk, kk.searching]);
      const ek = !!bk && !Xk && (kk.searching || Fk),
        Wk = bk ? sT(kk.names, bk) : "",
        Ok = (0, rk.useMemo)((() => VT(kk.catalogue, qk).slice(0, 8)), [kk.catalogue, qk]),
        Mk = ("list" === Dk ? cc.filter((kk => kk < xk)) : yc).map((kk => ({
          value: kk,
          label: String(kk)
        })));
      "list" === Dk && xk > 0 && Mk.push({
        value: xk,
        label: Ek("smpShop:all", {
          count: xk
        })
      });
      const kR = [];
      return null !== Nk && (Nk > 1 && kR.push({
        value: Nk - 1,
        label: Ek("smpShop:undercut", {
          price: LT(Nk - 1)
        })
      }), kR.push({
        value: Nk,
        label: Ek("smpShop:lowest", {
          price: LT(Nk)
        })
      })), null !== vk && vk !== Nk && kR.push({
        value: vk,
        label: Ek("smpShop:average", {
          price: LT(vk)
        })
      }), (0, cj.jsxs)(wr.b, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, cj.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, cj.jsx)("b", {
            children: Ek("list" === Dk ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, cj.jsx)(lT, {
            className: "SmpIconButton",
            "aria-label": Ek("smpShop:close"),
            onClick: kk.onClose,
            children: (0, cj.jsx)(jj.e, {
              name: "xmark"
            })
          })]
        }), "list" === Dk && (0, cj.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Ck = kk.inventory) && void 0 !== Ck && Ck.length ? kk.inventory.map((kk => {
            let {
              item: Rk,
              quantity: jk
            } = kk;
            return (0, cj.jsx)(lT, {
              title: Rk,
              className: Yr()("SmpPickerSlot", {
                SmpPickerSlotOn: Rk === bk
              }),
              onClick: () => {
                Vk(Rk)
              },
              children: (0, cj.jsx)(bT, {
                item: Rk,
                amount: jk
              })
            }, Rk)
          })) : (0, cj.jsx)("span", {
            className: "SmpMuted",
            children: Ek("smpShop:nothingToList")
          })
        }), ("list" === Dk || !bk) && (0, cj.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, cj.jsx)(Yj.d, {
            className: "SmpSearchInput",
            placeholderText: Ek("list" === Dk ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: qk,
            onValueChange: nk,
            blurOnEnter: !0,
            onEnter: () => {
              Ok[0] && Vk(Ok[0].name)
            }
          }, Kk), Ok.length > 0 && (0, cj.jsx)("div", {
            className: "SmpPicker",
            children: Ok.map((kk => {
              let {
                name: Rk
              } = kk;
              return (0, cj.jsx)(lT, {
                title: Rk,
                className: Yr()("SmpPickerSlot", {
                  SmpPickerSlotOn: Rk === bk
                }),
                onClick: () => {
                  Vk(Rk)
                },
                children: (0, cj.jsx)(bT, {
                  item: Rk
                })
              }, Rk)
            }))
          })]
        }), bk && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsxs)("div", {
            className: "SmpPickedName",
            children: [Wk, ek && (0, cj.jsx)(aT, {})]
          }), (0, cj.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, cj.jsxs)("div", {
              className: "SmpField",
              children: [(0, cj.jsxs)("span", {
                children: [Ek("smpShop:quantity"), "list" === Dk && Xk && (0, cj.jsx)("small", {
                  children: Ek("smpShop:youHave", {
                    count: xk
                  })
                })]
              }), (0, cj.jsx)(pT, {
                value: Ik,
                onChange: dk,
                max: Jk,
                label: Ek("smpShop:quantity")
              }), (0, cj.jsx)(KT, {
                options: Mk,
                value: Ik,
                onChange: dk,
                ariaLabel: Ek("smpShop:quantity")
              })]
            }), (0, cj.jsxs)("div", {
              className: "SmpField",
              children: [(0, cj.jsx)("span", {
                children: Ek("smpShop:pricePerItem")
              }), (0, cj.jsx)(pT, {
                value: Math.max(1, lk),
                onChange: ik,
                max: 9999999,
                step: zT,
                label: Ek("smpShop:pricePerItem")
              }), (0, cj.jsx)(KT, {
                options: kR,
                value: lk,
                onChange: ik,
                ariaLabel: Ek("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Dk && (0, cj.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, cj.jsxs)("span", {
              children: [Ek("smpShop:youGet"), " ", (0, cj.jsx)(IT, {
                amount: Math.max(0, sk - uk),
                exact: !0
              })]
            }), (0, cj.jsx)("small", {
              children: uk > 0 ? Ek("smpShop:listingFee", {
                fee: uk.toLocaleString("en-US")
              }) : Ek("smpShop:listingRules")
            })]
          }), (0, cj.jsx)(Rj.q, {
            className: "SmpSubmit",
            disabled: !mk && !hk && !Pk,
            loading: Pk || ek || Xk && kk.searching,
            onClick: gk,
            children: "list" === Dk ? Ek("smpShop:listButton", {
              count: Ik,
              item: Wk
            }) : (0, cj.jsxs)(cj.Fragment, {
              children: [Ek("smpShop:orderButton", {
                count: Ik,
                item: Wk
              }), " ", lk >= 1 && (0, cj.jsx)(IT, {
                amount: sk
              })]
            })
          })]
        })]
      })
    }

    function Ac() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), jk = hT(), Yk = null === (kk = jk.shopInfo[jk.categoryKey]) || void 0 === kk ? void 0 : kk.items, Qk = xT(Yk, "search"), wk = xT(Yk, "creator"), Tk = XT(Yk, "enchantedCreator"), ck = XT(Yk, "listing"), Uk = xT(Yk, "empty"), Ak = OT(Qk, ck.length > 0 || null !== Uk), {
        searched: Ck,
        shown: Ek,
        loading: Gk
      } = Ak, [Lk, Dk] = (0, rk.useState)(!1), [bk, Bk] = function() {
        const [kk, Rk] = (0, Yc.c)("smpMarketView", "list");
        return ["grid" === kk ? "grid" : "list", Rk]
      }(), Ik = "grid" === bk, dk = (0, rk.useMemo)((() => ck.filter((kk => {
        let {
          meta: Rk
        } = kk;
        return null !== Rk.seller && Rk.item === Ck
      })).map((kk => {
        let {
          meta: Rk
        } = kk;
        return Rk.pricePerItem
      })).sort(((kk, Rk) => kk - Rk))), [ck, Ck]), lk = (0, rk.useMemo)((() => {
        const kk = new Set(Ak.catalogue.map((kk => {
          let {
            name: Rk
          } = kk;
          return Rk
        })));
        return function(kk) {
          for (const Rk in kk)
            if ("sell" === kk[Rk].smp) return XT(kk[Rk].items, "sell").filter((kk => {
              let {
                item: Rk
              } = kk;
              return !Rk.enchant
            })).map((kk => {
              let {
                meta: Rk
              } = kk;
              return {
                item: Rk.item,
                quantity: Rk.quantity,
                sellPrice: Rk.pricePerItem
              }
            }));
          return []
        }(jk.shopInfo).filter((Rk => {
          let {
            item: jk
          } = Rk;
          return kk.has(jk)
        }))
      }), [jk.shopInfo, Ak.catalogue]);
      return (0, cj.jsx)(jc, {
        browser: Ak,
        className: "SmpMarketTab",
        recentLabel: Rk("smpShop:recentlyListed"),
        action: (0, cj.jsx)(Rj.q, {
          className: "SmpSellButton",
          onClick: () => {
            Dk((kk => !kk))
          },
          children: Rk("smpShop:sell")
        }),
        above: Lk && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(Uc, {
            mode: "list",
            creator: wk,
            inventory: lk,
            catalogue: Ak.catalogue,
            names: Ak.names,
            searching: Gk,
            prices: dk,
            onPickItem: Ak.searchFor,
            onClose: () => {
              Dk(!1)
            }
          }), Tk.length > 0 && (0, cj.jsx)(Cc, {
            entries: Tk
          })]
        }),
        listControls: (0, cj.jsx)(wc, {
          view: bk,
          onChange: Bk
        }),
        summary: Ek && (ck.length > 0 ? Rk(1 === ck.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: ck.length,
          price: LT(rc(ck, "min"))
        }) : Rk("smpShop:noOneSelling", {
          item: sT(Ak.names, Ek)
        })),
        list: Gk ? (0, cj.jsx)(ST, {
          grid: Ik
        }) : ck.length > 0 ? (0, cj.jsx)(Tc, {
          entries: ck,
          view: bk
        }) : Uk ? (0, cj.jsx)(nT, {
          entry: Uk
        }) : (0, cj.jsx)(ST, {
          count: 3,
          grid: Ik
        })
      })
    }

    function Cc(kk) {
      let {
        entries: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), Yk = hT(), [Qk, wk] = (0, rk.useState)({});
      return (0, cj.jsx)("div", {
        className: "SmpList",
        children: Rk.map((kk => {
          var Rk, rk, Tk;
          let {
            key: ck,
            item: yk,
            meta: Uk
          } = kk;
          const Ak = null !== (Rk = Qk[ck]) && void 0 !== Rk ? Rk : 1;
          return (0, cj.jsxs)(dT, {
            className: "SmpRow",
            children: [(0, cj.jsx)(bT, {
              item: Uk.item,
              amount: Uk.quantity,
              tier: null !== (rk = null === (Tk = yk.enchant) || void 0 === Tk ? void 0 : Tk.tier) && void 0 !== rk ? rk : null
            }), (0, cj.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, cj.jsx)("b", {
                children: (0, cj.jsx)(wT.e, {
                  text: yk.customTitle
                })
              }), (0, cj.jsx)(BT, {
                enchant: yk.enchant
              })]
            }), (0, cj.jsx)(pT, {
              value: Ak,
              onChange: kk => {
                wk({
                  ...Qk,
                  [ck]: kk
                })
              },
              max: 9999999,
              step: zT,
              label: jk("smpShop:pricePerItem")
            }), (0, cj.jsxs)(Rj.q, {
              loading: Yk.isPending(ck),
              onClick: () => {
                Yk.act(ck, String(Ak))
              },
              children: [jk("smpShop:list"), " ", (0, cj.jsx)(IT, {
                amount: Ak
              })]
            })]
          }, ck)
        }))
      })
    }
    const Ec = (0, rk.memo)((function(kk) {
      let {
        itemKey: Rk,
        item: jk,
        quantity: rk,
        pricePerItem: Yk,
        tier: Qk,
        selected: wk,
        onSelect: Tk
      } = kk;
      return (0, cj.jsxs)(lT, {
        className: Yr()("SmpInventorySlot", {
          SmpInventorySlotOn: wk
        }),
        title: jk,
        onClick: () => {
          Tk(Rk)
        },
        children: [(0, cj.jsx)(bT, {
          item: jk,
          amount: rk,
          tier: Qk
        }), (0, cj.jsx)(IT, {
          amount: Yk
        })]
      })
    }));

    function Gc() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), jk = hT(), Yk = null === (kk = jk.shopInfo[jk.categoryKey]) || void 0 === kk ? void 0 : kk.items, Qk = XT(Yk, "sell"), wk = xT(Yk, "empty"), [Tk, ck] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)({}), Ck = Qk.find((kk => {
        let {
          key: Rk
        } = kk;
        return Rk === Tk
      }));
      return 0 === Qk.length ? (0, cj.jsx)("div", {
        className: "SmpScreen",
        children: (0, cj.jsx)(qT, {
          title: wk ? (0, cj.jsx)(wT.e, {
            text: wk.item.customTitle
          }) : Rk("smpShop:nothingToSell"),
          children: wk && (0, cj.jsx)(wT.e, {
            text: wk.item.description
          })
        })
      }) : (0, cj.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, cj.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Qk.map((kk => {
            var Rk, jk;
            let {
              key: rk,
              item: Yk,
              meta: Qk
            } = kk;
            return (0, cj.jsx)(Ec, {
              itemKey: rk,
              item: Qk.item,
              quantity: Qk.quantity,
              pricePerItem: Qk.pricePerItem,
              tier: null !== (Rk = null === (jk = Yk.enchant) || void 0 === jk ? void 0 : jk.tier) && void 0 !== Rk ? Rk : null,
              selected: rk === Tk,
              onSelect: ck
            }, rk)
          }))
        }), (0, cj.jsx)(wr.b, {
          level: 3,
          surface: "panel",
          className: Yr()("SmpSellBar", {
            SmpSellBarIdle: !Ck
          }),
          children: Ck ? (0, cj.jsx)(Lc, {
            entry: Ck,
            choice: uT(Ck.item, Uk[Ck.key]),
            onChoose: kk => {
              Ak({
                ...Uk,
                [Ck.key]: kk
              })
            }
          }) : (0, cj.jsx)("span", {
            className: "SmpMuted",
            children: Rk("smpShop:tapToSell")
          })
        })]
      })
    }

    function Lc(kk) {
      var Rk, jk, rk, Yk;
      let {
        entry: Qk,
        choice: wk,
        onChoose: Tk
      } = kk;
      const {
        t: ck
      } = (0, yk.D)(), Uk = hT(), {
        key: Ak,
        item: Ck,
        meta: Ek
      } = Qk, Gk = fT("dropdown" === (null === (Rk = Ck.userInput) || void 0 === Rk ? void 0 : Rk.type) ? Ck.userInput.dropdownOptions : []), Lk = null === wk ? 0 : -(0, Ww.d)(Ck, wk);
      return (0, cj.jsxs)(cj.Fragment, {
        children: [(0, cj.jsx)(bT, {
          item: Ek.item,
          amount: Ek.quantity,
          tier: null !== (jk = null === (rk = Ck.enchant) || void 0 === rk ? void 0 : rk.tier) && void 0 !== jk ? jk : null
        }), (0, cj.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cj.jsx)("b", {
            children: (0, cj.jsx)(wT.e, {
              text: null !== (Yk = Ck.customTitle) && void 0 !== Yk ? Yk : Ek.item
            })
          }), (0, cj.jsx)(BT, {
            enchant: Ck.enchant
          }), (0, cj.jsx)("small", {
            children: ck("smpShop:sellEach", {
              count: Ek.quantity
            })
          })]
        }), (0, cj.jsx)(KT, {
          options: Gk.map((kk => {
            let {
              label: Rk,
              quantity: jk,
              isAll: rk
            } = kk;
            return {
              value: Rk,
              label: rk ? ck("smpShop:all", {
                count: jk
              }) : String(jk)
            }
          })),
          value: wk,
          onChange: Tk,
          ariaLabel: ck("smpShop:quantity")
        }), (0, cj.jsxs)(Rj.q, {
          loading: Uk.isPending(Ak),
          disabled: null === wk,
          onClick: () => {
            Uk.act(Ak, wk)
          },
          children: [ck("smpShop:sellButton"), " ", (0, cj.jsx)(IT, {
            amount: Lk
          })]
        })]
      })
    }
    var Dc = jk(4025),
      bc = jk(2782),
      Bc = jk(2686),
      Ic = jk(4018);

    function dc(kk) {
      let {
        count: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), rk = (0, Qk.d)().userContext.getPlayerRanks().includes(Sj.g.rank), Yk = (0, Bc.i)(), wk = rk ? Dc.j : Dc.d;
      return (0, cj.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [jk(Rk > wk ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Rk,
          limit: wk
        }), !rk && Yk && (0, cj.jsxs)(lT, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Ic.s)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, cj.jsx)(bc.e, {}), " ", jk("smpShop:hyperRankUpTo", {
            count: Dc.j
          })]
        })]
      })
    }

    function lc() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), jk = hT(), rk = null === (kk = jk.shopInfo[jk.categoryKey]) || void 0 === kk ? void 0 : kk.items, Yk = XT(rk, "collect"), Qk = XT(rk, "myListing"), wk = (kk, Rk) => jk.isPending(kk) || !1 === Rk.canBuy;
      return (0, cj.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, cj.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Rk("smpShop:readyToCollect")
        }), Yk.length > 0 ? (0, cj.jsx)("div", {
          className: "SmpList",
          children: Yk.map((kk => {
            var rk, Yk;
            let {
              key: Qk,
              item: Tk,
              meta: ck
            } = kk;
            return (0, cj.jsxs)(dT, {
              className: "SmpRow",
              children: [(0, cj.jsx)(bT, {
                item: "sold" === ck.type ? "Gold Coin" : ck.item,
                amount: "sold" === ck.type ? 0 : ck.quantity,
                tier: null !== (rk = null === (Yk = Tk.enchant) || void 0 === Yk ? void 0 : Yk.tier) && void 0 !== rk ? rk : null
              }), (0, cj.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cj.jsx)("b", {
                  children: (0, cj.jsx)(wT.e, {
                    text: Tk.customTitle
                  })
                }), (0, cj.jsx)(BT, {
                  enchant: Tk.enchant
                }), (0, cj.jsx)("small", {
                  children: (0, cj.jsx)(wT.e, {
                    text: Tk.description
                  })
                })]
              }), (0, cj.jsx)(Rj.j, {
                loading: wk(Qk, Tk),
                onClick: () => {
                  jk.act(Qk)
                },
                children: Rk("smpShop:collect")
              })]
            }, Qk)
          }))
        }) : (0, cj.jsx)(qT, {
          title: Rk("smpShop:nothingToCollect"),
          children: Rk("smpShop:nothingToCollectHint")
        }), (0, cj.jsx)(dc, {
          count: Qk.length
        }), Qk.length > 0 ? (0, cj.jsx)("div", {
          className: "SmpList",
          children: Qk.map((kk => {
            var rk, Yk;
            let {
              key: Qk,
              item: Tk,
              meta: ck
            } = kk;
            return (0, cj.jsxs)(dT, {
              className: "SmpRow",
              children: [(0, cj.jsx)(bT, {
                item: ck.item,
                amount: ck.quantity,
                tier: null !== (rk = null === (Yk = Tk.enchant) || void 0 === Yk ? void 0 : Yk.tier) && void 0 !== rk ? rk : null
              }), (0, cj.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cj.jsx)("b", {
                  children: (0, cj.jsx)(wT.e, {
                    text: Tk.customTitle
                  })
                }), (0, cj.jsx)(BT, {
                  enchant: Tk.enchant
                }), (0, cj.jsx)("small", {
                  children: Rk("smpShop:timeLeft", {
                    time: vT(ck.expiresAt)
                  })
                })]
              }), (0, cj.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, cj.jsx)(IT, {
                  amount: ck.pricePerItem
                }), (0, cj.jsx)("small", {
                  children: Rk("smpShop:each")
                })]
              }), (0, cj.jsx)(Rj.T, {
                loading: wk(Qk, Tk),
                onClick: () => {
                  jk.act(Qk)
                },
                children: Rk("smpShop:cancel")
              })]
            }, Qk)
          }))
        }) : (0, cj.jsx)(qT, {
          title: Rk("smpShop:noActiveListings"),
          children: Rk("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Sc(kk) {
      let {
        done: Rk,
        of: jk
      } = kk;
      return (0, cj.jsx)("span", {
        className: "SmpProgress",
        children: (0, cj.jsx)("i", {
          style: {
            width: `${Math.min(100,Rk/Math.max(1,jk)*100)}%`
          }
        })
      })
    }

    function qc(kk) {
      var Rk, jk, rk;
      let {
        entry: Yk,
        choice: Qk,
        onChoose: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), ck = hT(), {
        key: Uk,
        item: Ak,
        meta: Ck
      } = Yk, Ek = "dropdown" === (null === (Rk = Ak.userInput) || void 0 === Rk ? void 0 : Rk.type) ? Ak.userInput.dropdownOptions : [], Gk = !0 === Ck.processing, Lk = null !== Ck.creator && (Ck.owned > 0 || Gk), Dk = Lk && Ck.owned > 0 ? fT(Ek) : [], bk = null === Qk ? 0 : null !== (jk = null === (rk = Dk.find((kk => kk.label === Qk))) || void 0 === rk ? void 0 : rk.quantity) && void 0 !== jk ? jk : 0;
      return (0, cj.jsxs)(dT, {
        className: "SmpRow SmpOrderRow",
        children: [(0, cj.jsx)(bT, {
          item: Ck.item
        }), (0, cj.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cj.jsx)("b", {
            children: (0, cj.jsx)(wT.e, {
              text: Ak.customTitle
            })
          }), (0, cj.jsxs)("small", {
            children: [(0, cj.jsx)(IT, {
              amount: Ck.pricePerItem
            }), " ", Tk("smpShop:each"), " \xb7", " ", null === Ck.creator ? Tk("smpShop:you") : (0, cj.jsx)(wT.e, {
              text: [{
                entityName: Ck.creator
              }]
            })]
          }), (0, cj.jsx)(Sc, {
            done: Ck.delivered,
            of: Ck.wanted
          })]
        }), Lk ? (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(KT, {
            options: Dk.map((kk => {
              let {
                label: Rk,
                quantity: jk,
                isAll: rk
              } = kk;
              return {
                value: Rk,
                label: rk ? Tk("smpShop:max", {
                  count: jk
                }) : String(jk)
              }
            })),
            value: Qk,
            onChange: wk,
            ariaLabel: Tk("smpShop:quantity")
          }), (0, cj.jsxs)(Rj.q, {
            loading: ck.isPending(Uk) || Gk,
            disabled: null === Qk,
            onClick: () => {
              ck.act(Uk, Qk)
            },
            children: [Tk("smpShop:deliver"), " ", (0, cj.jsx)(IT, {
              amount: bk * Ck.pricePerItem
            })]
          })]
        }) : (0, cj.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Ck.creator ? Tk("smpShop:yourOrder") : Tk("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function nc() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), jk = hT(), Yk = null === (kk = jk.shopInfo[jk.categoryKey]) || void 0 === kk ? void 0 : kk.items, Qk = xT(Yk, "search"), wk = xT(Yk, "creator"), Tk = XT(Yk, "order"), ck = xT(Yk, "empty"), Uk = OT(Qk, Tk.length > 0 || null !== ck), [Ak, Ck] = (0, rk.useState)(!1), [Ek, Gk] = (0, rk.useState)({});
      return (0, cj.jsx)(jc, {
        browser: Uk,
        recentLabel: Rk("smpShop:recentOrders"),
        action: (0, cj.jsx)(Rj.q, {
          onClick: () => {
            Ck((kk => !kk))
          },
          children: Rk("smpShop:createOrder")
        }),
        above: Ak && (0, cj.jsx)(Uc, {
          mode: "order",
          creator: wk,
          catalogue: Uk.catalogue,
          names: Uk.names,
          searching: Uk.loading,
          prices: [],
          onPickItem: Uk.searchFor,
          onClose: () => {
            Ck(!1)
          }
        }),
        onBack: () => {
          Ck(!1)
        },
        summary: Tk.length > 0 && Rk(1 === Tk.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Tk.length,
          price: LT(rc(Tk, "max"))
        }),
        list: Uk.loading ? (0, cj.jsx)(ST, {}) : Tk.length > 0 ? (0, cj.jsx)(gT.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: JT,
          observerUpdateDeps: [Tk.length],
          children: Tk.map((kk => (0, cj.jsx)(qc, {
            entry: kk,
            choice: uT(kk.item, Ek[kk.key]),
            onChoose: Rk => {
              Gk({
                ...Ek,
                [kk.key]: Rk
              })
            }
          }, kk.key)))
        }) : ck ? (0, cj.jsx)(nT, {
          entry: ck
        }) : (0, cj.jsx)(ST, {
          count: 3
        })
      })
    }

    function Kc() {
      var kk;
      const {
        t: Rk
      } = (0, yk.D)(), jk = hT(), rk = XT(null === (kk = jk.shopInfo[jk.categoryKey]) || void 0 === kk ? void 0 : kk.items, "myOrder");
      return 0 === rk.length ? (0, cj.jsx)("div", {
        className: "SmpScreen",
        children: (0, cj.jsx)(qT, {
          title: Rk("smpShop:noOrders"),
          children: Rk("smpShop:noOrdersHint")
        })
      }) : (0, cj.jsx)("div", {
        className: "SmpScreen",
        children: (0, cj.jsx)("div", {
          className: "SmpList",
          children: rk.map((kk => {
            let {
              key: rk,
              item: Yk,
              meta: Qk
            } = kk;
            const wk = jk.isPending(rk) || !1 === Yk.canBuy;
            return (0, cj.jsxs)(dT, {
              className: "SmpRow",
              children: [(0, cj.jsx)(bT, {
                item: Qk.item,
                amount: Qk.collectable
              }), (0, cj.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cj.jsx)("b", {
                  children: (0, cj.jsx)(wT.e, {
                    text: Yk.customTitle
                  })
                }), (0, cj.jsxs)("small", {
                  children: [(0, cj.jsx)(IT, {
                    amount: Qk.pricePerItem
                  }), " ", Rk("smpShop:each"), Qk.collectable > 0 && ` \xb7 ${Rk("smpShop:readyCount",{count:Qk.collectable})}`]
                }), (0, cj.jsx)(Sc, {
                  done: Qk.delivered,
                  of: Qk.wanted
                })]
              }), Qk.collectable > 0 ? (0, cj.jsx)(Rj.j, {
                loading: wk,
                onClick: () => {
                  jk.act(rk)
                },
                children: Rk("smpShop:collectCount", {
                  count: Qk.collectable
                })
              }) : (0, cj.jsx)(Rj.T, {
                loading: wk,
                onClick: () => {
                  jk.act(rk)
                },
                children: Rk("smpShop:cancel")
              })]
            }, rk)
          }))
        })
      })
    }
    const ac = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      pc = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function zc(kk, Rk) {
      let jk = !1;
      const rk = {};
      for (const Yk in kk) Rk(Yk, kk[Yk]) ? rk[Yk] = kk[Yk] : jk = !0;
      return jk ? rk : kk
    }

    function Fc(kk) {
      var Rk, jk, Yk, Qk;
      const {
        show: wk,
        shopInfo: Tk,
        selectedCategoryKey: ck
      } = kk, {
        t: Uk
      } = (0, yk.D)(), Ak = null !== ck && void 0 !== ck ? ck : "", Ck = tT(Tk, Ak), Ek = null === (Rk = Tk[Ak]) || void 0 === Rk ? void 0 : Rk.items, Gk = null !== Ck, [Lk, Dk] = (0, rk.useState)({}), [bk, Bk] = (0, rk.useState)([]), [Ik, dk] = (0, rk.useState)(!1), [lk, Sk] = (0, rk.useState)(null), [, qk] = (0, rk.useState)(0), nk = (0, rk.useRef)(0), Kk = (0, rk.useRef)({}), ak = (0, rk.useRef)({
        items: Ek,
        pending: Lk,
        shopInfo: Tk,
        active: Gk,
        show: wk,
        canAfford: kk.canAfford,
        buy: kk.buy
      });
      ak.current = {
        items: Ek,
        pending: Lk,
        shopInfo: Tk,
        active: Gk,
        show: wk,
        canAfford: kk.canAfford,
        buy: kk.buy
      };
      const pk = (0, rk.useCallback)((kk => {
        nk.current++;
        const Rk = nk.current;
        Bk((jk => [{
          id: Rk,
          text: kk
        }, ...jk].slice(0, 8))), Sk(Rk)
      }), []);
      (0, rk.useEffect)((() => {
        if (null === lk) return;
        const kk = setTimeout((() => {
          Sk(null)
        }), ET.e);
        return () => {
          clearTimeout(kk)
        }
      }), [lk]), (0, rk.useEffect)((() => {
        const Rk = kk.message;
        if (!Rk) return;
        const {
          shopInfo: jk,
          active: rk,
          items: Yk
        } = ak.current, Qk = null !== Rk.categoryKey ? null !== tT(jk, Rk.categoryKey) : rk;
        (Qk || rk) && pk(Rk.text), Qk && Dk((kk => zc(kk, (kk => {
          var Rk, jk;
          return !ac.has(null === Yk || void 0 === Yk || null === (Rk = Yk[kk]) || void 0 === Rk || null === (jk = Rk.smp) || void 0 === jk ? void 0 : jk.kind)
        }))))
      }), [kk.message, pk]), (0, rk.useEffect)((() => {
        Dk((kk => zc(kk, ((kk, Rk) => PT(null === Ek || void 0 === Ek ? void 0 : Ek[kk]) === Rk.snapshot))))
      }), [Tk, Ek]);
      const zk = Object.keys(Lk).length > 0;
      (0, rk.useEffect)((() => {
        if (!zk) return;
        const kk = setInterval((() => {
          const {
            pending: kk,
            items: Rk,
            show: jk
          } = ak.current;
          if (!jk) return;
          qk((kk => kk + 1));
          const rk = Date.now(),
            Yk = Object.keys(kk).filter((jk => rk - kk[jk].at >= 12e3 && PT(null === Rk || void 0 === Rk ? void 0 : Rk[jk]) === kk[jk].snapshot));
          if (0 === Yk.length) return;
          const Qk = Yk.some((jk => {
            var rk, Yk;
            return "search" !== (null === Rk || void 0 === Rk || null === (rk = Rk[jk]) || void 0 === rk || null === (Yk = rk.smp) || void 0 === Yk ? void 0 : Yk.kind) || kk[jk].resend
          }));
          for (const wk of Yk) Kk.current[wk] = rk;
          Dk((kk => zc(kk, (kk => !Yk.includes(kk))))), Qk && pk(Uk("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(kk)
        }
      }), [zk]), (0, rk.useEffect)((() => {
        Dk({})
      }), [Ak]), (0, rk.useEffect)((() => {
        wk || dk(!1)
      }), [wk]);
      const Fk = (0, rk.useCallback)((function(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: rk,
            pending: Yk,
            canAfford: Qk,
            buy: wk
          } = ak.current, Tk = null === rk || void 0 === rk ? void 0 : rk[kk];
          if (!Tk || kk in Yk || !1 === Tk.canBuy) return !1;
          if (!Qk(Tk, (0, Ww.d)(Tk, Rk))) return !1;
          wk(kk, Tk, Rk);
          const ck = {
            snapshot: PT(Tk),
            at: Date.now(),
            resend: jk
          };
          return ak.current.pending = {
            ...ak.current.pending,
            [kk]: ck
          }, Dk((Rk => ({
            ...Rk,
            [kk]: ck
          }))), !0
        }), []),
        Hk = (0, rk.useMemo)((() => ({
          shopInfo: Tk,
          categoryKey: Ak,
          canAfford: kk.canAfford,
          isPending: kk => kk in Lk,
          gaveUpAt: kk => {
            var Rk;
            return null !== (Rk = Kk.current[kk]) && void 0 !== Rk ? Rk : 0
          },
          act: Fk,
          notify: pk
        })), [Tk, Ak, kk.canAfford, Lk, Fk, pk]),
        Zk = Math.min(...Object.values(Lk).map((kk => kk.at))),
        tk = zk && Date.now() - Zk > 1500,
        Xk = bk.length > 1,
        xk = null !== (jk = null === (Yk = Tk[Ak]) || void 0 === Yk ? void 0 : Yk.customTitle) && void 0 !== jk ? jk : Ak,
        Jk = null === (Qk = Tk[Ak]) || void 0 === Qk ? void 0 : Qk.description;
      let Nk = null;
      return "market" === Ck ? Nk = (0, cj.jsx)(Ac, {}) : "sell" === Ck ? Nk = (0, cj.jsx)(Gc, {}) : "collect" === Ck ? Nk = (0, cj.jsx)(lc, {}) : "orders" === Ck ? Nk = (0, cj.jsx)(nc, {}) : "myOrders" === Ck && (Nk = (0, cj.jsx)(Kc, {})), (0, cj.jsx)(mT.Provider, {
        value: Hk,
        children: (0, cj.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Gk,
          children: (0, cj.jsxs)("div", {
            className: "SmpShop",
            children: [(0, cj.jsx)("header", {
              className: "SmpHeader",
              children: (0, cj.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, cj.jsxs)("h2", {
                  children: [Ck && (0, cj.jsx)(jj.e, {
                    name: pc[Ck]
                  }), Uk(xk)]
                }), Jk && (0, cj.jsx)("p", {
                  children: (0, cj.jsx)(wT.e, {
                    text: Jk
                  })
                })]
              })
            }), (0, cj.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: wk && Nk
            }), (0, cj.jsxs)("button", {
              type: "button",
              className: Yr()("SmpStatus", {
                SmpStatusWaiting: zk,
                SmpStatusFresh: !zk && null !== lk,
                SmpStatusHasHistory: Xk
              }),
              "aria-live": "polite",
              "aria-expanded": Xk ? Ik : void 0,
              onClick: () => {
                Xk && dk((kk => !kk))
              },
              children: [zk ? (0, cj.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, cj.jsx)(aT, {}), Uk(tk ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : bk[0] ? (0, cj.jsx)("span", {
                className: "SmpStatusText",
                children: (0, cj.jsx)(wT.e, {
                  text: bk[0].text
                })
              }, bk[0].id) : (0, cj.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Uk("smpShop:ready")
              }), Xk && (0, cj.jsx)("small", {
                children: Uk("smpShop:recentMessages", {
                  count: bk.length
                })
              })]
            }), Ik && Xk && (0, cj.jsx)(wr.b, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: bk.map((kk => (0, cj.jsx)("div", {
                children: (0, cj.jsx)(wT.e, {
                  text: kk.text
                })
              }, kk.id)))
            })]
          })
        })
      })
    }
    var Hc = jk(2633),
      Zc = jk(9816);
    const oc = "\x1floadout";

    function tc(kk) {
      const Rk = [];
      for (const jk in kk) {
        const rk = kk[jk].loadout;
        rk && Rk.push({
          categoryKey: jk,
          config: rk
        })
      }
      return Rk.sort(((kk, Rk) => Xc(kk.config) - Xc(Rk.config)))
    }

    function Xc(kk) {
      return "gun" === kk.slot ? 0 : kk.tier
    }

    function xc(kk) {
      const Rk = [];
      for (const jk of (0, ET.n)(kk)) kk[jk].loadout ? Rk.includes(oc) || Rk.push(oc) : Rk.push(jk);
      return Rk
    }

    function Jc(kk, Rk) {
      const jk = [];
      for (const rk in kk) {
        const Yk = kk[rk].loadout;
        (null === Yk || void 0 === Yk ? void 0 : Yk.kind) === Rk && jk.push({
          key: rk,
          item: kk[rk],
          meta: Yk
        })
      }
      return jk.sort(((kk, Rk) => {
        const jk = vc(kk.meta) - vc(Rk.meta);
        return 0 !== jk ? jk : kk.meta.free !== Rk.meta.free ? kk.meta.free ? -1 : 1 : kk.key.localeCompare(Rk.key)
      }))
    }
    const Nc = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function vc(kk) {
      return "gun" === kk.kind ? Nc.indexOf(kk.gunClass) : 0
    }
    const fc = ["damage", "fireRate", "accuracy"];

    function ic(kk, Rk) {
      var jk, rk, Yk;
      const Qk = Zc.b[kk];
      if (!Qk) return null;
      const wk = {
        ...Qk,
        ...Rk
      };
      return {
        damage: wk.damage * (null !== (jk = wk.shotPelletCount) && void 0 !== jk ? jk : 1),
        fireRate: Vc(wk.fireRate, null !== (rk = wk.burstCount) && void 0 !== rk ? rk : 1, null !== (Yk = wk.burstDelay) && void 0 !== Yk ? Yk : 0),
        accuracy: -(wk.altInaccuracyStanding + wk.altInaccuracyFromShot),
        clipSize: wk.clipSize
      }
    }

    function Vc(kk, Rk, jk) {
      return 6e4 * Rk / (6e4 / kk + (Rk - 1) * jk)
    }

    function sc(kk, Rk, jk, rk) {
      if ("accuracy" !== kk) return jk <= 0 ? 1 : Rk / jk;
      const Yk = Math.sqrt(-rk) - Math.sqrt(-jk);
      return Yk <= 0 ? 1 : 1 - (Math.sqrt(-Rk) - Math.sqrt(-jk)) / Yk * .94
    }

    function uc(kk) {
      let {
        iconName: Rk
      } = kk;
      return Uk.gameBridge.lookup("isItemName", Rk) ? (0, cj.jsx)(kT.c, {
        itemName: Rk,
        amount: 1
      }) : (0, cj.jsx)(jj.e, {
        name: Rk,
        className: "2x"
      })
    }

    function Pc(kk) {
      let {
        currency: Rk,
        className: jk,
        iconRef: rk
      } = kk;
      return (0, cj.jsx)("span", {
        ref: rk,
        className: jk,
        style: {
          color: Rk.iconColour
        },
        children: (0, cj.jsx)(uc, {
          iconName: Rk.icon
        })
      })
    }
    const mc = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function hc(kk) {
      let {
        entry: Rk,
        stats: jk,
        bars: rk,
        compared: Yk,
        buy: Qk,
        canAfford: wk,
        currency: Tk
      } = kk;
      const {
        t: ck
      } = (0, yk.D)(), {
        meta: Uk
      } = Rk;
      return (0, cj.jsxs)("div", {
        className: Yr()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Uk.equipped,
          LoadoutCardLocked: !Uk.unlocked
        }),
        children: [!Uk.unlocked && (0, cj.jsx)(jj.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, cj.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, cj.jsx)(kT.c, {
            itemName: Uk.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, cj.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, cj.jsx)("b", {
            children: Rk.key
          }), (0, cj.jsxs)("small", {
            children: [ck(mc[Uk.gunClass]), jk && (0, cj.jsxs)(cj.Fragment, {
              children: [" \xb7 ", ck("loadoutShop:rounds", {
                count: jk.clipSize
              })]
            })]
          })]
        }), jk && rk && (0, cj.jsx)("div", {
          className: "LoadoutStats",
          children: fc.map((kk => {
            const Rk = Yk ? function(kk, Rk) {
              const jk = Math.max(Math.abs(kk), Math.abs(Rk), 1);
              return Math.abs(kk - Rk) / jk < .05 ? null : kk > Rk ? "better" : "worse"
            }(jk[kk], Yk[kk]) : null;
            return (0, cj.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, cj.jsx)("span", {
                children: ck(`loadoutShop:${kk}`)
              }), (0, cj.jsx)("div", {
                className: "LoadoutBar",
                children: (0, cj.jsx)("i", {
                  className: Yr()({
                    LoadoutBarBetter: "better" === Rk,
                    LoadoutBarWorse: "worse" === Rk
                  }),
                  style: {
                    width: 100 * rk[kk] + "%"
                  }
                })
              })]
            }, kk)
          }))
        }), (0, cj.jsx)(ec, {
          entry: Rk,
          buy: Qk,
          canAfford: wk,
          currency: Tk
        })]
      })
    }

    function gc(kk) {
      let {
        entry: Rk,
        buy: jk,
        canAfford: rk,
        currency: Yk
      } = kk;
      const {
        meta: Qk
      } = Rk;
      return (0, cj.jsxs)("div", {
        className: Yr()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Qk.equipped,
          LoadoutCardLocked: !Qk.unlocked
        }),
        children: [!Qk.unlocked && (0, cj.jsx)(jj.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, cj.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, cj.jsx)(jj.e, {
            name: Qk.icon
          })
        }), (0, cj.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, cj.jsx)("b", {
            children: Rk.key
          }), (0, cj.jsx)("small", {
            children: Qk.description
          })]
        }), (0, cj.jsx)(ec, {
          entry: Rk,
          buy: jk,
          canAfford: rk,
          currency: Yk
        })]
      })
    }

    function ec(kk) {
      let {
        entry: Rk,
        buy: jk,
        canAfford: rk,
        currency: Yk
      } = kk;
      const {
        t: Qk
      } = (0, yk.D)(), {
        meta: wk,
        item: Tk
      } = Rk, ck = () => {
        jk(Rk.key, Tk)
      };
      return (0, cj.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [wk.equipped && (0, cj.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, cj.jsx)(jj.e, {
            name: "check"
          }), Qk("loadoutShop:equipped")]
        }), wk.unlocked && !wk.equipped && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)("span", {
            className: "LoadoutCardState",
            children: wk.free ? Qk("loadoutShop:free") : Qk("loadoutShop:owned")
          }), (0, cj.jsx)(Rj.d, {
            className: "LoadoutCardButton",
            disabled: !rk,
            onClick: ck,
            children: Qk("loadoutShop:equip")
          })]
        }), !wk.unlocked && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsxs)("span", {
            className: Yr()("LoadoutPrice", {
              LoadoutPriceShort: !rk
            }),
            children: [Yk && (0, cj.jsx)(Pc, {
              currency: Yk,
              className: "LoadoutPriceIcon"
            }), Tk.cost]
          }), (0, cj.jsx)(Rj.j, {
            className: "LoadoutCardButton",
            disabled: !rk,
            onClick: ck,
            children: Qk("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Wc(kk) {
      let {
        shopInfo: Rk,
        selectedCategoryKey: jk,
        selectCategory: Yk,
        buy: Qk,
        canAfford: wk,
        currencyAmounts: Tk
      } = kk;
      const {
        t: ck
      } = (0, yk.D)(), Uk = tc(Rk), {
        loadout: Ak,
        items: Ck
      } = Rk[jk], Ek = kk => wk(kk, (0, Ww.d)(kk, null)), Gk = {
        buy: (kk, Rk) => {
          Ek(Rk) && Qk(kk, Rk)
        },
        affordable: Ek,
        currencyAmounts: Tk
      };
      return (0, cj.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, cj.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, cj.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, cj.jsx)("h2", {
              children: ck("loadoutShop:title")
            }), (0, cj.jsx)("p", {
              children: ck("loadoutShop:subtitle")
            })]
          }), (0, cj.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Uk.map((kk => {
              var Qk, wk;
              const {
                config: ck
              } = kk;
              return (0, cj.jsxs)(rk.Fragment, {
                children: ["perk" === ck.slot && (0, cj.jsx)(Mc, {
                  points: ck.points,
                  reached: (null !== (Qk = null === Tk || void 0 === Tk || null === (wk = Tk[ck.pointsCurrency]) || void 0 === wk ? void 0 : wk.amount) && void 0 !== Qk ? Qk : 0) >= ck.points
                }), (0, cj.jsx)(ky, {
                  slot: kk,
                  items: Rk[kk.categoryKey].items,
                  selected: kk.categoryKey === jk,
                  onClick: () => {
                    Yk(kk.categoryKey)
                  }
                })]
              }, kk.categoryKey)
            }))
          }), (0, cj.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === Ak || void 0 === Ak ? void 0 : Ak.slot) && (0, cj.jsx)(jy, {
              items: Ck,
              ...Gk
            }), "perk" === (null === Ak || void 0 === Ak ? void 0 : Ak.slot) && (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)("p", {
                className: "LoadoutPickerNote",
                children: ck("loadoutShop:tierPicker", {
                  tier: Ak.tier,
                  points: Ak.points
                })
              }), (0, cj.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Jc(Ck, "perk").map((kk => (0, cj.jsx)(gc, {
                  entry: kk,
                  buy: Gk.buy,
                  canAfford: Ek(kk.item),
                  currency: Oc(Tk, kk.item)
                }, kk.key)))
              })]
            })]
          })]
        })
      })
    }

    function Oc(kk, Rk) {
      return Rk.currency ? null === kk || void 0 === kk ? void 0 : kk[Rk.currency] : void 0
    }

    function Mc(kk) {
      let {
        points: Rk,
        reached: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: Yr()("LoadoutStep", {
          LoadoutStepReached: jk
        }),
        title: rk("loadoutShop:pointsTooltip", {
          points: Rk
        }),
        children: [(0, cj.jsx)(jj.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, cj.jsxs)("span", {
          children: [jk && (0, cj.jsx)(jj.e, {
            name: "check"
          }), rk("loadoutShop:points", {
            points: Rk
          })]
        })]
      })
    }

    function ky(kk) {
      let {
        slot: Rk,
        items: jk,
        selected: rk,
        onClick: Yk
      } = kk;
      const {
        t: Qk
      } = (0, yk.D)(), {
        config: wk
      } = Rk, Tk = "gun" === wk.slot ? Ry(Jc(jk, "gun")) : Ry(Jc(jk, "perk")), ck = "gun" === wk.slot ? Qk("loadoutShop:gun") : Qk("loadoutShop:tier", {
        tier: wk.tier
      });
      return (0, cj.jsxs)("button", {
        type: "button",
        className: Yr()("LoadoutSlot", {
          LoadoutSlotSelected: rk,
          LoadoutSlotEmpty: !Tk
        }),
        "data-pad-tab": !0,
        "data-pad-selected": rk ? "true" : void 0,
        "aria-pressed": rk,
        onClick: Yk,
        children: [(0, cj.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Tk || void 0 === Tk ? void 0 : Tk.meta.kind) && (0, cj.jsx)(kT.c, {
            itemName: Tk.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Tk || void 0 === Tk ? void 0 : Tk.meta.kind) && (0, cj.jsx)(jj.e, {
            name: Tk.meta.icon
          }), !Tk && (0, cj.jsx)(jj.e, {
            name: "plus"
          })]
        }), (0, cj.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, cj.jsx)("small", {
            children: ck
          }), (0, cj.jsx)("b", {
            children: Tk ? Tk.key : Qk("gun" === wk.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Ry(kk) {
      var Rk;
      return null !== (Rk = kk.find((kk => kk.meta.equipped))) && void 0 !== Rk ? Rk : null
    }

    function jy(kk) {
      let {
        items: Rk,
        buy: jk,
        affordable: rk,
        currencyAmounts: Yk
      } = kk;
      const {
        t: Qk
      } = (0, yk.D)(), wk = Jc(Rk, "gun"), Tk = Ry(wk), ck = {};
      for (const {
          meta: yk
        }
        of wk) {
        const kk = Hc.c.get(`${yk.gun}GunStats`),
          Rk = ic(yk.gun, kk);
        Rk && (ck[yk.gun] = Rk)
      }
      const Uk = function(kk) {
          const Rk = {},
            jk = {};
          for (const Yk of fc) {
            Rk[Yk] = -1 / 0, jk[Yk] = 1 / 0;
            for (const rk in kk) Rk[Yk] = Math.max(Rk[Yk], kk[rk][Yk]), jk[Yk] = Math.min(jk[Yk], kk[rk][Yk])
          }
          const rk = {};
          for (const Yk in kk) {
            rk[Yk] = {};
            for (const Qk of fc) rk[Yk][Qk] = Math.max(.06, sc(Qk, kk[Yk][Qk], Rk[Qk], jk[Qk]))
          }
          return rk
        }(ck),
        Ak = Tk ? ck[Tk.meta.gun] : void 0,
        [Ck, Ek] = Qk("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, cj.jsxs)(cj.Fragment, {
        children: [Tk && (0, cj.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Ck, (0, cj.jsx)("b", {
            className: "LoadoutGold",
            children: Tk.key
          }), Ek]
        }), (0, cj.jsx)("div", {
          className: "LoadoutGunGrid",
          children: wk.map((kk => (0, cj.jsx)(hc, {
            entry: kk,
            stats: ck[kk.meta.gun],
            bars: Uk[kk.meta.gun],
            compared: kk.meta.equipped ? void 0 : Ak,
            buy: jk,
            canAfford: rk(kk.item),
            currency: Oc(Yk, kk.item)
          }, kk.key)))
        })]
      })
    }
    var ry = jk(2375);
    const Yy = (0, rk.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Qy = jk(6133),
      wy = jk(39115);

    function Ty(kk, Rk, jk) {
      const rk = kk.filter((kk => kk !== Rk));
      return rk.splice(jk, 0, Rk), rk
    }

    function cy(kk, Rk) {
      return kk.length === Rk.length && kk.every(((kk, jk) => kk === Rk[jk]))
    }
    var yy = jk(39127);

    function Uy(kk) {
      let {
        count: Rk,
        max: jk,
        canReset: Yk,
        onReset: Qk,
        onDone: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), [ck, Uk] = (0, rk.useState)(!1);
      return (0, rk.useEffect)((() => {
        if (!ck) return;
        const kk = window.setTimeout((() => {
          Uk(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(kk)
        }
      }), [ck]), (0, cj.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, cj.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Tk("bedwarsShop:editing")
        }), (0, cj.jsxs)(wr.b, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Yr()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Rk >= jk
          }),
          title: Tk("bedwarsShop:pinnedCount", {
            pinned: Rk,
            max: jk
          }),
          children: [(0, cj.jsx)(jj.e, {
            name: "thumbs-up"
          }), Rk, "/", jk]
        }), (0, cj.jsxs)(wr.b, {
          level: 3,
          surface: "raised",
          interactive: Yk,
          as: "button",
          type: "button",
          className: Yr()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: ck
          }),
          disabled: !Yk,
          "aria-label": Tk("bedwarsShop:resetQuickBuy"),
          title: Tk("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            ck ? (Uk(!1), Qk()) : Uk(!0)
          },
          children: [(0, cj.jsx)(jj.e, {
            name: "rotate-left"
          }), ck && Tk("bedwarsShop:resetConfirm")]
        }), (0, cj.jsxs)(wr.b, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: wk,
          children: [(0, cj.jsx)(jj.e, {
            name: "check"
          }), Tk("bedwarsShop:done")]
        })]
      })
    }
    var Ay = jk(39131),
      Cy = jk(1992);

    function Ey(kk) {
      let {
        item: Rk,
        state: jk,
        currency: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)();
      if ((0, wy.B)(jk)) {
        var Qk;
        const kk = null === (Qk = Rk.bedwars) || void 0 === Qk ? void 0 : Qk.tiers,
          rk = void 0 !== kk && kk.owned >= kk.total;
        return (0, cj.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, cj.jsx)(jj.e, {
            name: "done" === jk ? "check" : "xmark"
          }), rk && Yk("bedwarsShop:max"), !rk && Rk.buyButtonText && (0, cj.jsx)(wT.e, {
            text: Rk.buyButtonText
          })]
        })
      }
      return (0, cj.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [rk && (0, cj.jsx)(Pc, {
          currency: rk,
          className: "BedwarsTilePriceIcon"
        }), (0, cj.jsx)("b", {
          children: (0, Ww.d)(Rk, null)
        }), "short" === jk && (0, cj.jsx)(jj.e, {
          name: "lock"
        })]
      })
    }

    function Gy(kk) {
      let {
        paid: Rk,
        price: jk
      } = kk;
      return (0, cj.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, cj.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * Rk / jk + "%"
          }
        }), (0, cj.jsxs)("b", {
          children: [Rk, "/", jk]
        })]
      })
    }

    function Ly(kk) {
      var Rk;
      let {
        item: jk
      } = kk;
      return (0, cj.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, cj.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [jk.image && (0, cj.jsx)(jT, {
            item: jk
          }), (null !== (Rk = jk.amount) && void 0 !== Rk ? Rk : 0) > 1 && (0, cj.jsx)("b", {
            className: "BedwarsTileAmount",
            children: jk.amount
          })]
        })
      })
    }

    function Dy(kk) {
      var Rk, jk, Yk, Qk, wk, Tk;
      let {
        itemKey: ck,
        keyCode: Uk,
        touch: Ak,
        item: Ck,
        state: Ek,
        currency: Gk,
        waiting: Lk,
        actions: Dk
      } = kk;
      const {
        t: bk
      } = (0, yk.D)(), Bk = (0, rk.useRef)(null), Ik = (0, rk.useRef)({
        itemKey: ck,
        state: Ek,
        actions: Dk
      });
      Ik.current = {
        itemKey: ck,
        state: Ek,
        actions: Dk
      };
      const dk = (0, rk.useRef)(null),
        lk = (0, rk.useRef)(0),
        Sk = (0, rk.useRef)(0),
        qk = (0, rk.useRef)(null),
        nk = (0, rk.useRef)(!1),
        Kk = !0 === (null === (Rk = Ck.bedwars) || void 0 === Rk ? void 0 : Rk.stackable),
        ak = null === (jk = Ck.bedwars) || void 0 === jk ? void 0 : jk.board,
        pk = () => {
          var kk, Rk;
          window.clearTimeout(lk.current), window.clearInterval(Sk.current), null === (kk = qk.current) || void 0 === kk || kk.abort(), qk.current = null, dk.current = null, null === (Rk = Bk.current) || void 0 === Rk || Rk.classList.remove("BedwarsTileHolding")
        };
      (0, rk.useEffect)((() => pk), []);
      const zk = (0, wy.B)(Ek);
      return (0, cj.jsxs)(wr.b, {
        as: "button",
        level: 3,
        interactive: !zk,
        ref: Bk,
        type: "button",
        className: Yr()("BedwarsTile", `BedwarsTile-${Ek}`),
        "data-key-code": null !== Uk && void 0 !== Uk ? Uk : void 0,
        "aria-disabled": zk || void 0,
        "data-pad-repeat": null !== (Yk = (0, UT.d)(Ck)) && void 0 !== Yk ? Yk : void 0,
        "data-pad-repeat-wait": Lk || void 0,
        onPointerDown: kk => {
          if (kk.button > 0 || (0, yT.n)(kk.nativeEvent)) return;
          pk(), nk.current = !1, dk.current = {
            x: kk.clientX,
            y: kk.clientY
          };
          const Rk = "mouse" !== kk.pointerType;
          lk.current = window.setTimeout((() => {
            (kk => {
              const Rk = Bk.current;
              if (!dk.current || !Rk) return;
              const jk = Kk && "buy" === Ik.current.state;
              if ((jk || kk) && (nk.current = !0, kk && Ik.current.actions.showTip(Ik.current.itemKey, Rk), jk && Ik.current.actions.attempt(Ik.current.itemKey, Rk, !1))) {
                Rk.classList.add("BedwarsTileHolding");
                const kk = new AbortController;
                window.addEventListener("pointerdown", pk, {
                  capture: !0,
                  signal: kk.signal
                }), window.addEventListener("blur", pk, {
                  signal: kk.signal
                }), document.addEventListener("visibilitychange", pk, {
                  signal: kk.signal
                }), qk.current = kk;
                let jk = 0;
                Sk.current = window.setInterval((() => {
                  (++jk > 16 || !Ik.current.actions.attempt(Ik.current.itemKey, Rk, !0)) && pk()
                }), 250)
              }
            })(Rk)
          }), 380)
        },
        onPointerMove: kk => {
          const Rk = dk.current;
          !Rk || nk.current || (0, Cy.d)(Rk, kk) || window.clearTimeout(lk.current)
        },
        onPointerUp: pk,
        onPointerCancel: pk,
        onPointerLeave: kk => {
          pk(), "mouse" === kk.pointerType && Dk.showTip(null, null)
        },
        onPointerEnter: kk => {
          "mouse" === kk.pointerType && Bk.current && Dk.showTip(ck, Bk.current)
        },
        onContextMenu: kk => {
          kk.preventDefault()
        },
        onClick: kk => {
          const Rk = nk.current && kk.detail > 0;
          kk.detail > 0 && (nk.current = !1), Rk || Bk.current && Dk.attempt(ck, Bk.current, !1)
        },
        children: [(Uk || Ak || Ck.badge) && (0, cj.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Uk && (0, cj.jsx)(NQ.e, {
            keyCode: Uk,
            padHidesKey: !0
          }), Ak && (0, cj.jsx)(wr.b, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: kk => {
              kk.stopPropagation()
            },
            onClick: kk => {
              kk.stopPropagation(), Dk.showTip(ck, Bk.current)
            },
            children: (0, cj.jsx)(jj.e, {
              name: "circle-info"
            })
          }), Ck.badge && (0, cj.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, cj.jsx)(wT.e, {
              text: Ck.badge.text
            })
          })]
        }), (null === (Qk = Ck.bedwars) || void 0 === Qk ? void 0 : Qk.tiers) && (0, cj.jsx)(Ay.b, {
          owned: Ck.bedwars.tiers.owned,
          total: Ck.bedwars.tiers.total
        }), (0, cj.jsx)(Ly, {
          item: Ck
        }), (0, cj.jsxs)("span", {
          className: "BedwarsTileName",
          children: [ak && bk(`bedwarsShop:${ak}`), !ak && (0, cj.jsx)(wT.e, {
            text: null !== (wk = Ck.customTitle) && void 0 !== wk ? wk : ck
          })]
        }), ak && (0, cj.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, cj.jsx)(wT.e, {
            text: Ck.description
          })
        }), (null === (Tk = Ck.bedwars) || void 0 === Tk ? void 0 : Tk.chipIn) && (0, cj.jsx)(Gy, {
          paid: Ck.bedwars.chipIn.paid,
          price: Ck.bedwars.chipIn.price
        }), (0, cj.jsx)(Ey, {
          item: Ck,
          state: Ek,
          currency: Gk
        })]
      })
    }

    function by(kk) {
      kk.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function By(kk) {
      var Rk, jk;
      let {
        itemKey: rk,
        item: Yk,
        className: Qk,
        corner: wk,
        extra: Tk,
        bar: ck,
        ...yk
      } = kk;
      return (0, cj.jsxs)(wr.b, {
        as: "button",
        level: 3,
        type: "button",
        className: Yr()("BedwarsTile", "BedwarsEditTile", Qk),
        onContextMenu: kk => {
          kk.preventDefault()
        },
        ...yk,
        children: [(0, cj.jsx)("span", {
          className: "BedwarsTileCorner",
          children: wk
        }), Tk, (null === (Rk = Yk.bedwars) || void 0 === Rk ? void 0 : Rk.tiers) && (0, cj.jsx)(Ay.b, {
          owned: Yk.bedwars.tiers.owned,
          total: Yk.bedwars.tiers.total
        }), (0, cj.jsx)(Ly, {
          item: Yk
        }), (0, cj.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, cj.jsx)(wT.e, {
            text: null !== (jk = Yk.customTitle) && void 0 !== jk ? jk : rk
          })
        }), ck]
      })
    }

    function Iy(kk) {
      let {
        shopInfo: Rk,
        categoryKey: jk,
        editable: Yk,
        draft: Qk,
        setDraft: wk,
        touch: Tk,
        tileStateOf: ck,
        currencyOf: Uk,
        keyCodes: Ak
      } = kk;
      const {
        t: Ck
      } = (0, yk.D)(), Ek = Yk.maxPins, [Gk, Lk] = (0, rk.useState)(null), Dk = null !== Gk && Qk.includes(Gk) ? Gk : null, bk = function(kk) {
        const [Rk, jk] = (0, rk.useState)(null), Yk = (0, rk.useRef)(null), Qk = (0, rk.useRef)(null), wk = (0, rk.useRef)(!1), Tk = (0, rk.useRef)(kk);
        return Tk.current = kk, (0, rk.useEffect)((() => () => {
          var kk;
          null === (kk = Qk.current) || void 0 === kk || kk.abort()
        }), []), {
          dragging: Rk,
          ghostRef: Yk,
          onPointerDown: (kk, Rk) => {
            var rk;
            if (wk.current = !1, Rk.button > 0 || (0, yT.n)(Rk.nativeEvent)) return;
            null === (rk = Qk.current) || void 0 === rk || rk.abort();
            const ck = new AbortController;
            Qk.current = ck;
            const yk = {
                x: Rk.clientX,
                y: Rk.clientY
              },
              Uk = Rk.pointerId;
            let Ak = !1;
            window.addEventListener("pointermove", (Rk => {
              if (Rk.pointerId !== Uk || !Ak && (0, Cy.d)(yk, Rk)) return;
              Ak || (Ak = !0, jk({
                pin: kk,
                x: Rk.clientX,
                y: Rk.clientY
              }));
              const rk = Yk.current;
              rk && (rk.style.left = `${Rk.clientX}px`, rk.style.top = `${Rk.clientY}px`), Tk.current(kk, Rk.clientX, Rk.clientY)
            }), {
              signal: ck.signal
            });
            const Ck = kk => {
              kk.pointerId === Uk && (ck.abort(), Ak && (wk.current = !0, jk(null)))
            };
            window.addEventListener("pointerup", Ck, {
              signal: ck.signal
            }), window.addEventListener("pointercancel", Ck, {
              signal: ck.signal
            })
          },
          endsDrag: () => {
            const kk = wk.current;
            return wk.current = !1, kk
          }
        }
      }(((kk, Rk, jk) => {
        var rk;
        const Yk = null === (rk = document.elementFromPoint(Rk, jk)) || void 0 === rk ? void 0 : rk.closest("[data-qb-slot]"),
          Tk = Yk ? Math.min(Number(Yk.dataset.qbSlot), Qk.length - 1) : -1; - 1 !== Tk && Qk[Tk] !== kk && wk(Ty(Qk, kk, Tk))
      })), Bk = Rk[jk].items;
      if (jk !== Yk.categoryKey) return (0, cj.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, wy.O)(Bk).map((kk => {
          var Rk;
          const jk = Bk[kk],
            rk = null === (Rk = jk.bedwars) || void 0 === Rk ? void 0 : Rk.pin,
            Yk = void 0 !== rk && Qk.includes(rk);
          return (0, cj.jsx)(By, {
            itemKey: kk,
            item: jk,
            className: Yr()({
              BedwarsEditTilePinned: Yk,
              BedwarsEditTileOff: void 0 === rk || !Yk && Qk.length >= Ek
            }),
            "aria-disabled": void 0 === rk || void 0,
            "aria-pressed": Yk,
            corner: null,
            bar: (0, cj.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, cj.jsx)(jj.e, {
                name: Yk ? "check" : "plus"
              }), Ck(Yk ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: kk => {
              const Rk = void 0 === rk ? null : function(kk, Rk, jk) {
                return kk.includes(Rk) ? kk.filter((kk => kk !== Rk)) : kk.length < jk ? [...kk, Rk] : null
              }(Qk, rk, Ek);
              Rk ? wk(Rk) : by(kk.currentTarget)
            }
          }, kk)
        }))
      });
      const Ik = function(kk) {
          const Rk = new Map;
          for (const {
              categoryKey: rk,
              tab: Yk
            }
            of(0, wy.k)(kk)) {
            if (null === Yk || "quickBuy" === Yk) continue;
            const Qk = kk[rk].items;
            for (const kk in Qk) {
              var jk;
              const Yk = null === (jk = Qk[kk].bedwars) || void 0 === jk ? void 0 : jk.pin;
              void 0 === Yk || Rk.has(Yk) || Rk.set(Yk, {
                categoryKey: rk,
                itemKey: kk
              })
            }
          }
          return Rk
        }(Rk),
        dk = Qk.flatMap((kk => {
          const jk = Ik.get(kk);
          return jk ? [{
            pin: kk,
            ...jk,
            item: Rk[jk.categoryKey].items[jk.itemKey]
          }] : []
        })),
        lk = function(kk) {
          return (0, wy.O)(kk).filter((Rk => {
            var jk;
            return void 0 === (null === (jk = kk[Rk].bedwars) || void 0 === jk ? void 0 : jk.pin)
          }))
        }(Bk),
        Sk = Math.max(0, Ek - dk.length),
        qk = bk.dragging && Ik.get(bk.dragging.pin),
        nk = kk => {
          null !== Dk && wk(Ty(Qk, Dk, Math.min(kk, Qk.length - 1))), Lk(null)
        };
      return (0, cj.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [dk.map(((kk, Rk) => {
          var jk, rk;
          let {
            pin: Yk,
            itemKey: yk,
            item: Ek
          } = kk;
          const Gk = Tk ? null : null !== (jk = Ak[Rk]) && void 0 !== jk ? jk : null;
          return (0, cj.jsx)(By, {
            itemKey: yk,
            item: Ek,
            className: Yr()("BedwarsEditTileMovable", `BedwarsTile-${ck(Ek)}`, {
              BedwarsEditTileSelected: Dk === Yk,
              BedwarsEditTileDragging: (null === (rk = bk.dragging) || void 0 === rk ? void 0 : rk.pin) === Yk
            }),
            "data-qb-slot": Rk,
            "data-pad-key": `quickBuy-${Yk}`,
            "aria-pressed": Dk === Yk,
            corner: (0, cj.jsxs)(cj.Fragment, {
              children: [Gk && (0, cj.jsx)(NQ.e, {
                keyCode: Gk,
                padHidesKey: !0
              }), Tk && (0, cj.jsx)(jj.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, cj.jsx)(wr.b, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": Ck("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: kk => {
                kk.stopPropagation()
              },
              onClick: kk => {
                kk.stopPropagation(), Lk(null), wk(Qk.filter((kk => kk !== Yk)))
              },
              children: (0, cj.jsx)(jj.e, {
                name: "xmark"
              })
            }),
            bar: (0, cj.jsx)(Ey, {
              item: Ek,
              state: ck(Ek),
              currency: Uk(Ek)
            }),
            onPointerDown: kk => {
              bk.onPointerDown(Yk, kk)
            },
            onClick: () => {
              bk.endsDrag() || (null === Dk || Dk === Yk ? Lk(Dk === Yk ? null : Yk) : nk(Rk))
            }
          }, Yk)
        })), lk.map(((kk, Rk) => {
          var jk;
          const rk = Bk[kk],
            Yk = Tk ? null : null !== (jk = Ak[dk.length + Rk]) && void 0 !== jk ? jk : null;
          return (0, cj.jsx)(By, {
            itemKey: kk,
            item: rk,
            className: Yr()("BedwarsEditTileLocked", `BedwarsTile-${ck(rk)}`),
            "data-qb-slot": dk.length + Rk,
            title: Ck("bedwarsShop:luckyLocked"),
            corner: (0, cj.jsxs)(cj.Fragment, {
              children: [Yk && (0, cj.jsx)(NQ.e, {
                keyCode: Yk,
                padHidesKey: !0
              }), rk.badge && (0, cj.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, cj.jsx)(wT.e, {
                  text: rk.badge.text
                })
              })]
            }),
            extra: (0, cj.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, cj.jsx)(jj.e, {
                name: "lock"
              })
            }),
            bar: (0, cj.jsx)(Ey, {
              item: rk,
              state: ck(rk),
              currency: Uk(rk)
            }),
            onClick: kk => {
              null === Dk ? by(kk.currentTarget) : nk(Qk.length - 1)
            }
          }, kk)
        })), Array.from({
          length: Sk
        }, ((kk, Rk) => (0, cj.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": dk.length + lk.length + Rk,
          children: (0, cj.jsx)(jj.e, {
            name: "plus"
          })
        }, Rk))), bk.dragging && qk && (0, cj.jsx)("span", {
          ref: bk.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: bk.dragging.x,
            top: bk.dragging.y
          },
          children: (0, cj.jsx)(jT, {
            item: Rk[qk.categoryKey].items[qk.itemKey]
          })
        })]
      })
    }
    var dy = jk(2640);
    const ly = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      Sy = new Map([
        [dy.h, "shield-halved"],
        [dy.i, "gavel"],
        [dy.m, "hammer"]
      ]);

    function qy(kk) {
      let {
        tabs: Rk,
        labels: jk,
        named: rk,
        selectedCategoryKey: Yk,
        selectCategory: Qk,
        traderDot: wk,
        disabled: Tk,
        editKey: ck,
        manageLobby: Uk
      } = kk;
      const {
        t: Ak
      } = (0, yk.D)();
      return (0, cj.jsxs)("nav", {
        className: Yr()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: rk
        }),
        "data-pad-tabs": "2",
        children: [Rk.map(((kk, Rk) => {
          var ck;
          const {
            categoryKey: yk,
            tab: Uk
          } = kk, Ak = yk === Yk, Ck = jk[Rk], Ek = Tk(kk);
          return (0, cj.jsxs)(wr.b, {
            level: 3,
            surface: "raised",
            interactive: !Ek,
            as: "button",
            type: "button",
            className: Yr()("BedwarsShopTab", {
              BedwarsShopTabSelected: Ak
            }),
            "aria-label": rk ? void 0 : Ck,
            title: rk ? void 0 : Ck,
            "aria-pressed": Ak,
            disabled: Ek,
            "data-pad-tab": !0,
            "data-pad-selected": Ak ? "true" : void 0,
            "data-pad-default-focus": Ak && (0, UT.f)(yk) || void 0,
            onClick: () => {
              Qk(yk)
            },
            children: [(0, cj.jsx)(jj.e, {
              name: null === Uk ? null !== (ck = Sy.get(yk)) && void 0 !== ck ? ck : "list" : ly[Uk]
            }), rk && (0, cj.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Ck
            }), (0, wy.D)(Uk) && !Ak && wk && (0, cj.jsx)(YT.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, yk)
        })), ck && (0, cj.jsx)(wr.b, {
          level: 3,
          surface: "raised",
          interactive: !ck.disabled,
          as: "button",
          type: "button",
          className: Yr()("BedwarsShopTab", {
            BedwarsShopTabSelected: ck.editing
          }),
          "aria-label": Ak(ck.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Ak(ck.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": ck.editing,
          disabled: ck.disabled,
          onClick: ck.toggle,
          children: (0, cj.jsx)(jj.e, {
            name: ck.editing ? "check" : "pen"
          })
        }), Uk && (0, cj.jsx)(wr.b, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Ak("lobbyManageEntry:manageLobby"),
          title: Ak("lobbyManageEntry:manageLobby"),
          onClick: Uk,
          "data-pad-destructive": !0,
          children: (0, cj.jsx)(jj.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function ny(kk) {
      var Rk;
      const jk = function(kk) {
          var Rk;
          const jk = (0, wy.k)(kk).find((kk => {
              let {
                tab: Rk
              } = kk;
              return "quickBuy" === Rk
            })),
            rk = jk && (null === (Rk = kk[jk.categoryKey].bedwars) || void 0 === Rk ? void 0 : Rk.quickBuy);
          return jk && rk ? {
            categoryKey: jk.categoryKey,
            ...rk
          } : null
        }(kk),
        [Yk, Qk] = (0, rk.useState)(null),
        wk = (0, rk.useRef)(Yk);
      wk.current = Yk;
      const Tk = null === jk || void 0 === jk ? void 0 : jk.pins,
        ck = (0, rk.useRef)(Tk);
      ck.current = Tk;
      const [yk, Ak] = (0, rk.useState)(null), Ck = () => {
        var kk;
        const Rk = wk.current;
        if (!Rk) return null;
        const jk = null !== (kk = ck.current) && void 0 !== kk ? kk : Rk.from;
        return cy(Rk.pins, Rk.from) || cy(Rk.pins, jk) ? null : (Uk.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Rk.pins
        }), jk)
      }, Ek = () => {
        const kk = Ck();
        kk && Ak(kk), Qk(null)
      }, Gk = null !== jk;
      (0, rk.useEffect)((() => {
        !Gk && wk.current && Ek()
      }), [Gk]), (0, rk.useEffect)((() => () => {
        Ck()
      }), []);
      const Lk = null !== yk && void 0 !== Tk && cy(Tk, yk);
      return yk && !Lk && Ak(null), {
        editable: jk,
        saving: Lk,
        draft: null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.pins) && void 0 !== Rk ? Rk : null,
        setDraft: kk => {
          Qk((Rk => Rk && {
            from: Rk.from,
            pins: kk
          }))
        },
        start: () => {
          jk && Qk({
            from: jk.pins,
            pins: [...jk.pins]
          })
        },
        finish: Ek
      }
    }

    function Ky(kk) {
      let {
        scrollerRef: Rk
      } = kk;
      const jk = (0, rk.useRef)(null),
        Yk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => {
        const kk = Rk.current,
          rk = jk.current,
          Qk = Yk.current;
        if (!kk || !rk || !Qk) return;
        const wk = () => {
          const Rk = kk.clientHeight / Math.max(1, kk.scrollHeight);
          rk.classList.toggle("BedwarsShopScrollbarIdle", kk.scrollHeight - kk.clientHeight <= 1);
          const jk = Math.max(28, Math.round(rk.clientHeight * Math.min(1, Rk))),
            Yk = Math.max(1, kk.scrollHeight - kk.clientHeight);
          Qk.style.height = `${jk}px`, Qk.style.transform = `translateY(${Math.round((rk.clientHeight-jk)*kk.scrollTop/Yk)}px)`
        };
        wk(), kk.addEventListener("scroll", wk, {
          passive: !0
        });
        const Tk = new ResizeObserver(wk);
        return Tk.observe(kk), kk.firstElementChild && Tk.observe(kk.firstElementChild), () => {
          kk.removeEventListener("scroll", wk), Tk.disconnect()
        }
      }), [Rk]);
      return (0, cj.jsx)("div", {
        ref: jk,
        className: "BedwarsShopScrollbar",
        onPointerDown: kk => {
          const jk = Rk.current,
            rk = Yk.current;
          if (!jk || !rk || kk.target !== kk.currentTarget) return;
          const Qk = kk.clientY < rk.getBoundingClientRect().top;
          jk.scrollBy({
            top: (Qk ? -1 : 1) * jk.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, cj.jsx)(wr.b, {
          level: 2,
          surface: "control",
          ref: Yk,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: kk => {
            const rk = Rk.current,
              Qk = jk.current,
              wk = Yk.current;
            if (!rk || !Qk || !wk) return;
            kk.preventDefault(), kk.stopPropagation(), wk.setPointerCapture(kk.pointerId);
            const Tk = kk.clientY,
              ck = rk.scrollTop,
              yk = (rk.scrollHeight - rk.clientHeight) / Math.max(1, Qk.clientHeight - wk.offsetHeight),
              Uk = kk => {
                rk.scrollTop = ck + (kk.clientY - Tk) * yk
              },
              Ak = () => {
                wk.removeEventListener("pointermove", Uk), wk.removeEventListener("pointerup", Ak), wk.removeEventListener("pointercancel", Ak)
              };
            wk.addEventListener("pointermove", Uk), wk.addEventListener("pointerup", Ak), wk.addEventListener("pointercancel", Ak)
          }
        })
      })
    }
    var ay = jk(39137),
      py = jk(4667),
      zy = jk(39135);

    function Fy(kk) {
      let {
        currencyAmounts: Rk,
        fx: jk,
        onFxEnd: rk
      } = kk;
      return (0, cj.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Rk && Hy(Object.keys(Rk)).map((kk => {
          const Yk = Rk[kk];
          return Yk.hidden ? null : (0, cj.jsx)(Zy, {
            currency: kk,
            info: Yk,
            fx: jk.filter((Rk => Rk.currency === kk)),
            onFxEnd: rk
          }, kk)
        }))
      })
    }

    function Hy(kk) {
      const Rk = kk => {
        const Rk = zy.e.indexOf(kk);
        return -1 === Rk ? zy.e.length : Rk
      };
      return [...kk].sort(((kk, jk) => Rk(kk) - Rk(jk)))
    }

    function Zy(kk) {
      var Rk;
      let {
        currency: jk,
        info: Yk,
        fx: Qk,
        onFxEnd: wk
      } = kk;
      const Tk = (0, rk.useRef)(null),
        ck = (0, rk.useRef)(null);
      (0, py.i)(jk, ck);
      const yk = (0, py.k)(jk, Yk.amount),
        Uk = null === (Rk = Qk.findLast((kk => null === kk.amount))) || void 0 === Rk ? void 0 : Rk.id;
      return (0, rk.useEffect)((() => {
        var kk;
        void 0 !== Uk && (null === (kk = Tk.current) || void 0 === kk || kk.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [Uk]), (0, cj.jsxs)(wr.b, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: Tk,
        className: Yr()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === yk
        }),
        title: jk,
        children: [(0, cj.jsx)(Pc, {
          currency: Yk,
          className: "BedwarsShopChipIcon",
          iconRef: ck
        }), (0, cj.jsx)("b", {
          children: (0, ay.c)(yk, 4)
        }), Qk.map((kk => (0, cj.jsx)("i", {
          className: null === kk.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            wk(kk.id)
          },
          children: null !== kk.amount && `-${kk.amount}`
        }, kk.id)))]
      })
    }
    const oy = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const ty = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let Xy = !1;

    function xy() {
      return !Xy
    }
    const Jy = ["upgrades", "luckyUpgrades"],
      Ny = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function vy(kk) {
      var Rk, jk, Yk;
      const {
        shopInfo: Qk,
        selectedCategoryKey: wk,
        selectCategory: Tk,
        canAfford: ck,
        currencyAmounts: Uk,
        awaitingPurchase: Ak,
        message: Ck,
        renderCategoryRows: Gk,
        manageLobby: Lk
      } = kk, {
        t: Dk
      } = (0, yk.D)(), {
        isTouchScreen: bk
      } = (0, Ek.p)(["isTouchScreen"]), Bk = !0 === (null === (Rk = (0, yy.g)()) || void 0 === Rk ? void 0 : Rk.goldDot), Ik = (0, rk.useContext)(Yy), dk = (0, xY.o)(wy.g), lk = (0, wy.d)(Qk, dk), Sk = (0, wy.H)(Qk, lk), qk = (0, wy.T)(Qk, lk, dk), nk = (0, rk.useRef)(null), Kk = (0, rk.useRef)(null), ak = (0, rk.useRef)(null), pk = (0, rk.useRef)(0), [zk, Fk] = (0, rk.useState)(null), [Hk, Zk] = (0, rk.useState)([]), [tk, Xk] = (0, rk.useState)([]), xk = ny(Qk), Jk = xk.draft, Nk = (0, wy.k)(Qk), vk = (0, rk.useRef)(null), fk = Nk.map((kk => {
        var Rk;
        let {
          categoryKey: jk,
          tab: rk
        } = kk;
        return Dk(null === rk ? null !== (Rk = Qk[jk].customTitle) && void 0 !== Rk ? Rk : jk : `bedwarsShop:${rk}`)
      })), ik = [...fk, Lk && "manageLobby", xk.editable && "editQuickBuy", Jk && "editing"].join(), Vk = function(kk, Rk) {
        const [jk, Yk] = (0, rk.useState)(""), [Qk, wk] = (0, rk.useState)("measureIcons"), Tk = (0, rk.useRef)(0), [ck, yk] = (0, rk.useState)(""), Uk = `${jk}|${Rk}`, Ak = (0, rk.useRef)(null);
        return (0, rk.useLayoutEffect)((() => {
          const Rk = kk.current;
          if (!Rk) return;
          const jk = new ResizeObserver((() => {
            var kk, jk;
            const rk = Rk.querySelector(oy);
            Yk(`${Rk.offsetWidth}:${null!==(kk=null===rk||void 0===rk?void 0:rk.offsetWidth)&&void 0!==kk?kk:0}x${null!==(jk=null===rk||void 0===rk?void 0:rk.offsetHeight)&&void 0!==jk?jk:0}`)
          }));
          return jk.observe(Rk), Ak.current = jk, () => {
            jk.disconnect(), Ak.current = null
          }
        }), [kk]), (0, rk.useLayoutEffect)((() => {
          var Rk;
          const jk = Ak.current,
            rk = null === (Rk = kk.current) || void 0 === Rk ? void 0 : Rk.querySelector(oy);
          if (jk && rk) return jk.observe(rk), () => {
            jk.unobserve(rk)
          }
        }), [kk, Rk]), (0, rk.useLayoutEffect)((() => {
          wk("measureIcons")
        }), [jk, Rk]), (0, rk.useLayoutEffect)((() => {
          const Rk = kk.current;
          if (Rk && 0 !== Rk.offsetWidth)
            if ("measureIcons" === Qk) Tk.current = Rk.offsetHeight, wk("measureNames");
            else if ("measureNames" === Qk) {
            yk(Uk);
            const kk = Rk.querySelector(".BedwarsShopTabs"),
              jk = Rk.getBoundingClientRect().right - parseFloat(getComputedStyle(Rk).paddingRight),
              rk = Rk.scrollWidth > Rk.clientWidth + 1 || null !== kk && kk.getBoundingClientRect().right > jk + 1;
            wk(Rk.offsetHeight > Tk.current || rk ? "icons" : "names")
          }
        }), [Qk, jk, kk, Uk]), {
          named: "names" === Qk || "measureNames" === Qk,
          settled: ("names" === Qk || "icons" === Qk) && ck === Uk
        }
      }(vk, ik), sk = function(kk, Rk, jk, Yk, Qk) {
        const [wk, Tk] = (0, rk.useState)(""), [ck, yk] = (0, rk.useState)(!1);
        return (0, rk.useLayoutEffect)((() => {
          const Rk = kk.current;
          if (!Rk) return;
          const jk = new ResizeObserver((() => {
            Tk(`${Rk.offsetWidth}x${Rk.offsetHeight}`)
          }));
          return jk.observe(Rk), () => {
            jk.disconnect()
          }
        }), [kk]), (0, rk.useLayoutEffect)((() => {
          yk(!1)
        }), [wk, Yk]), (0, rk.useLayoutEffect)((() => {
          const kk = Rk.current,
            rk = jk.current;
          !ck && Qk && kk && rk && kk.offsetHeight > 0 && rk.offsetHeight > kk.offsetHeight + 1 && yk(!0)
        }), [Rk, jk, ck, Qk, wk, Yk]), ck
      }(nk, Kk, ak, `${qk}|${ik}`, Vk.settled), uk = null === (jk = Nk.find((kk => kk.categoryKey === wk))) || void 0 === jk ? void 0 : jk.tab, Pk = (0, wy.y)(null !== uk && void 0 !== uk ? uk : null), mk = Qk[wk].items, hk = (0, wy.l)(mk), gk = (0, wy.O)(mk), ek = (0, wy.Q)(Qk, wk, dk), Wk = kk => ck(kk, (0, Ww.d)(kk, null)), Ok = kk => kk.currency ? null === Uk || void 0 === Uk ? void 0 : Uk[kk.currency] : void 0, Mk = (0, rk.useRef)({
        props: kk,
        items: mk,
        selectedTab: uk
      });
      Mk.current = {
        props: kk,
        items: mk,
        selectedTab: uk
      }, (0, rk.useEffect)((() => {
        var kk;
        null === (kk = Kk.current) || void 0 === kk || kk.scrollTo({
          top: 0
        }), Fk(null)
      }), [wk]), (0, Qy.d)((kk => !bk && Ny.includes(kk.code) && !kk.ctrlKey && !kk.altKey && !kk.metaKey && !(0, ry.isTypingInInput)()), (kk => {
        var Rk, jk;
        (kk.stopPropagation(), kk.repeat) || (null === (Rk = Kk.current) || void 0 === Rk || null === (jk = Rk.querySelector(`.BedwarsTile[data-key-code="${kk.code}"]`)) || void 0 === jk || jk.click())
      }));
      const kR = kk => {
          Zk((Rk => [...Rk, kk]))
        },
        RR = {
          attempt: (kk, Rk, jk) => {
            const {
              props: rk,
              items: Yk,
              selectedTab: Qk
            } = Mk.current, wk = Yk[kk];
            if (!wk) return !1;
            if (jk && rk.awaitingPurchase) return !0;
            const Tk = (0, Ww.d)(wk, null),
              ck = (0, wy.P)(wk, rk.canAfford(wk, Tk));
            if ("buy" !== ck) return Rk.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === ck && wk.currency && kR({
              id: pk.current++,
              currency: wk.currency,
              amount: null
            }), !1;
            rk.buy(kk, wk), Rk.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), wk.currency && Tk > 0 && kR({
              id: pk.current++,
              currency: wk.currency,
              amount: Tk
            });
            const yk = Rk.querySelector(".BedwarsTileArtBox");
            if (yk && Qk && !Jy.includes(Qk)) {
              const kk = yk.getBoundingClientRect(),
                Rk = {
                  id: pk.current++,
                  item: wk,
                  left: kk.left,
                  top: kk.top,
                  size: kk.width,
                  drop: window.innerHeight - kk.top
                };
              Xk((kk => [...kk, Rk]))
            }
            return !0
          },
          showTip: (kk, Rk) => {
            if (null === kk || null === Rk) return void Fk(null);
            const jk = Rk.getBoundingClientRect();
            Fk({
              itemKey: kk,
              left: jk.left + jk.width / 2,
              top: jk.top,
              bottom: jk.bottom
            })
          }
        },
        jR = (kk, Rk, jk) => {
          var rk;
          const Yk = mk[Rk];
          return (0, cj.jsx)(Dy, {
            itemKey: Rk,
            keyCode: null !== (rk = Ny[jk]) && void 0 !== rk ? rk : null,
            touch: bk,
            item: Yk,
            state: (0, wy.P)(Yk, Wk(Yk)),
            currency: Ok(Yk),
            waiting: Ak,
            actions: RR
          }, kk)
        },
        rR = xk.editable,
        YR = rR && {
          editing: null !== Jk,
          disabled: xk.saving,
          toggle: () => {
            null === Jk ? xk.start() : xk.finish(), Tk(rR.categoryKey)
          }
        },
        QR = zk ? mk[zk.itemKey] : void 0;
      ! function(kk, Rk) {
        const jk = (0, rk.useRef)(kk);
        jk.current = kk, (0, rk.useEffect)((() => {
          const kk = () => {
            Xy = jk.current, Rk(null)
          };
          return window.addEventListener("pointerdown", kk, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", kk, {
              capture: !0
            }), Xy = !1
          }
        }), [Rk])
      }(void 0 !== QR, Fk);
      const wR = {
        "--bwRows": Sk,
        "--bwCols": lk.columns,
        "--bwTileMinW": `${lk.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, cj.jsxs)("div", {
        ref: nk,
        className: Yr()("BedwarsShopHost", {
          BedwarsShopTouch: bk,
          BedwarsShopScrolls: sk,
          BedwarsShopFullTiles: lk.fullTiles
        }),
        style: wR,
        children: [(0, cj.jsxs)(wr.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Yr()("BedwarsShop", {
            BedwarsShopEditing: Jk
          }),
          children: [(0, cj.jsxs)("header", {
            ref: vk,
            className: "BedwarsShopHead",
            children: [(0, cj.jsx)(qy, {
              tabs: Nk,
              labels: fk,
              named: Vk.named,
              selectedCategoryKey: wk,
              selectCategory: Tk,
              traderDot: Bk,
              disabled: kk => {
                let {
                  categoryKey: Rk,
                  tab: jk
                } = kk;
                return null !== Jk && ! function(kk, Rk) {
                  return "quickBuy" === kk || Object.values(Rk).some((kk => {
                    var Rk;
                    return void 0 !== (null === (Rk = kk.bedwars) || void 0 === Rk ? void 0 : Rk.pin)
                  }))
                }(jk, Qk[Rk].items)
              },
              editKey: YR,
              manageLobby: Lk
            }), Jk && rR && YR && (0, cj.jsx)(Uy, {
              count: Jk.length,
              max: rR.maxPins,
              canReset: !cy(Jk, rR.defaults),
              onReset: () => {
                xk.setDraft([...rR.defaults])
              },
              onDone: YR.toggle
            }), !Jk && (0, cj.jsx)(Fy, {
              currencyAmounts: Uk,
              fx: Hk,
              onFxEnd: kk => {
                Zk((Rk => Rk.filter((Rk => Rk.id !== kk))))
              }
            }), (0, cj.jsx)("div", {
              ref: Ik,
              className: "BedwarsShopClose"
            })]
          }), (0, cj.jsxs)(wr.b, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": qk
            },
            children: [(0, cj.jsx)("div", {
              ref: ak,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, cj.jsx)("div", {
              ref: Kk,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                Fk(null)
              },
              children: (0, cj.jsxs)("div", {
                className: Yr()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, wy.t)(mk)
                }),
                children: [Pk && (0, cj.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Gk()
                }), hk.length > 0 && (0, cj.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": hk.length
                  },
                  children: hk.map(((kk, Rk) => {
                    let {
                      stat: jk,
                      itemKey: rk
                    } = kk;
                    return jR(jk, rk, Rk)
                  }))
                }), Jk && rR && !Pk && (0, cj.jsx)(Iy, {
                  shopInfo: Qk,
                  categoryKey: wk,
                  editable: rR,
                  draft: Jk,
                  setDraft: xk.setDraft,
                  touch: bk,
                  tileStateOf: kk => (0, wy.P)(kk, Wk(kk)),
                  currencyOf: Ok,
                  keyCodes: Ny
                }, wk), !Jk && !Pk && (0, cj.jsx)("div", {
                  className: Yr()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== ek
                  }),
                  style: null === ek ? void 0 : {
                    "--bwGridRows": ek
                  },
                  children: gk.map(((kk, Rk) => jR(kk, kk, hk.length + Rk)))
                })]
              })
            }), (0, cj.jsx)(Ky, {
              scrollerRef: Kk
            })]
          }), Ck]
        }), zk && QR && (0, cj.jsxs)(wr.b, {
          level: 3,
          surface: "page",
          className: Yr()("BedwarsShopTip", {
            BedwarsShopTipBelow: zk.top < 120
          }),
          style: {
            "--bwTipX": `${zk.left}px`,
            top: zk.top < 120 ? zk.bottom : zk.top
          },
          children: [(0, cj.jsx)("b", {
            children: (0, cj.jsx)(wT.e, {
              text: null !== (Yk = QR.customTitle) && void 0 !== Yk ? Yk : zk.itemKey
            })
          }), (0, cj.jsx)(wT.e, {
            text: QR.description
          })]
        }), tk.map((kk => (0, cj.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: kk.left,
            top: kk.top,
            width: kk.size,
            height: kk.size,
            "--bwDrop": `${kk.drop}px`
          },
          onAnimationEnd: () => {
            Xk((Rk => Rk.filter((Rk => Rk.id !== kk.id))))
          },
          children: kk.item.image && (0, cj.jsx)(jT, {
            item: kk.item
          })
        }, kk.id)))]
      })
    }

    function fy(kk) {
      let {
        currency: Rk,
        info: jk,
        smaller: Yk,
        show: Qk
      } = kk;
      const wk = (0, rk.useRef)(null);
      (0, py.i)(Rk, wk, Qk);
      const Tk = (0, py.k)(Rk, jk.amount);
      return (0, cj.jsxs)("div", {
        className: Yr()("ShopCurrencyDiv", {
          SmallText: Yk
        }),
        children: [(0, cj.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, cj.jsx)("div", {
            ref: wk,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: jk.iconColour
            },
            children: (0, cj.jsx)(uc, {
              iconName: jk.icon
            })
          }), "\xa0", (0, ay.c)(Tk, 6)]
        }), void 0 !== jk.subtext && jk.subtext.length > 0 && (0, cj.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, cj.jsx)(wT.e, {
            text: jk.subtext
          })
        })]
      })
    }
    class iy {
      constructor(kk) {
        this.info = kk
      }
      static fromShopInfo(kk) {
        const Rk = {};
        for (const jk in kk) {
          const rk = !0 === kk[jk].redDot && !0 !== kk[jk].forceRemoveRedDot;
          Rk[jk] = {
            redDot: rk,
            items: {}
          };
          for (const Yk in kk[jk].items) {
            const rk = kk[jk].items[Yk],
              Qk = !0 === rk.redDot && !0 !== rk.forceRemoveRedDot;
            Rk[jk].items[Yk] = {
              redDot: Qk
            }
          }
        }
        return new iy(Rk)
      }
      anyCategoryHasRedDots() {
        for (const kk in this.info)
          if (this.categoryHasRedDot(kk)) return !0;
        return !1
      }
      doesCategoryExist(kk) {
        return !(0, Bk.B)(this.info[kk])
      }
      categoryHasRedDot(kk) {
        return !0 === this.info[kk].redDot
      }
      updateCategoryRedDot(kk, Rk) {
        this.info[kk].redDot = Rk
      }
      doesItemExist(kk, Rk) {
        return this.doesCategoryExist(kk) && !(0, Bk.B)(this.info[kk].items[Rk])
      }
      itemHasRedDot(kk, Rk) {
        return !0 === this.info[kk].items[Rk].redDot
      }
      updateItemRedDot(kk, Rk, jk) {
        this.info[kk].items[Rk].redDot = jk
      }
      shallowCopy() {
        return new iy(this.info)
      }
    }

    function Vy(kk, Rk) {
      return `${kk}\x1f${Rk}`
    }

    function sy(kk, Rk, jk) {
      const rk = iy.fromShopInfo(kk);
      for (const Tk in kk) {
        var Yk;
        if (jk.doesCategoryExist(Tk)) {
          (null === (Yk = Rk[Tk]) || void 0 === Yk ? void 0 : Yk.redDot) === kk[Tk].redDot && rk.updateCategoryRedDot(Tk, jk.categoryHasRedDot(Tk));
          for (const Yk in kk[Tk].items) {
            var Qk, wk;
            jk.doesItemExist(Tk, Yk) && ((null === (Qk = Rk[Tk]) || void 0 === Qk || null === (wk = Qk.items[Yk]) || void 0 === wk ? void 0 : wk.redDot) === kk[Tk].items[Yk].redDot && rk.updateItemRedDot(Tk, Yk, jk.itemHasRedDot(Tk, Yk)))
          }
        }
      }
      return rk
    }

    function uy(kk, Rk, jk, rk, Yk) {
      if (null !== Rk && !rk) return Rk;
      if (null === jk || !kk[jk] || Yk && !rk) {
        const Rk = (0, wy.p)(kk);
        return Rk.length > 0 ? Rk[0] : null
      }
      return jk
    }

    function Py(kk, Rk, jk) {
      if ((0, Bk.B)(kk) || 0 === Object.keys(kk).length) return {
        shopInfo: {},
        redDotInfo: iy.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: rk,
        autoSelectCategory: Yk
      } = function(kk) {
        const Rk = Ik.siteUsedData[Ik.siteUsed].adConfig.showRewardedAds,
          jk = {};
        let rk = null;
        for (const Yk in kk) {
          const Qk = kk[Yk],
            wk = {};
          let Tk = !1;
          for (const kk in Qk.items) {
            const jk = Qk.items[kk];
            (0, Ww.j)(jk, Rk) && (wk[kk] = jk, Tk = !0)
          }
          Tk && (jk[Yk] = {
            ...Qk,
            items: wk
          }, !0 === Qk.autoSelectCategory && (rk = Yk))
        }
        return {
          shopInfo: jk,
          autoSelectCategory: rk
        }
      }(kk);
      return {
        shopInfo: rk,
        redDotInfo: sy(rk, Rk.shopInfo, Rk.redDotInfo),
        selectedCategoryKey: uy(rk, Yk, Rk.selectedCategoryKey, jk, (0, wy.x)(rk) && !(0, wy.x)(Rk.shopInfo))
      }
    }

    function my(kk, Rk, jk, rk, Yk) {
      const Qk = {},
        wk = (kk, Rk, wk, Tk) => {
          var ck, yk;
          const Uk = Vy(kk, Rk),
            Ak = null !== (ck = jk[Uk]) && void 0 !== ck ? ck : jk[Rk];
          if (null !== (yk = Tk.userInput) && void 0 !== yk && yk.type) switch (Tk.userInput.type) {
            case "dropdown": {
              var Ck;
              const kk = !Ak || !Tk.userInput.dropdownOptions.some((kk => (0, Ww.e)(kk) === Ak)),
                Rk = Tk.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === wk || void 0 === wk || null === (Ck = wk.userInput) || void 0 === Ck ? void 0 : Ck.type) || JSON.stringify(wk.userInput.dropdownOptions) !== JSON.stringify(Tk.userInput.dropdownOptions)),
                jk = Tk.userInput,
                rk = !(0, Bk.B)(jk.initialValue) && jk.dropdownOptions.some((kk => (0, Ww.e)(kk) === jk.initialValue));
              var Ek;
              if (kk || Rk)
                if (rk) Qk[Uk] = null !== (Ek = Tk.userInput.initialValue) && void 0 !== Ek ? Ek : null;
                else Tk.userInput.dropdownOptions.length > 0 ? Qk[Uk] = (0, Ww.e)(Tk.userInput.dropdownOptions[0]) : Qk[Uk] = null;
              else Qk[Uk] = Ak;
              return
            }
            case "text":
            case "number":
              var Gk, Lk, Dk;
              if ((null === wk || void 0 === wk ? void 0 : wk.userInput) !== Tk.userInput) Qk[Uk] = null !== (Gk = null !== (Lk = Tk.userInput.initialValue) && void 0 !== Lk ? Lk : Ak) && void 0 !== Gk ? Gk : "";
              else Qk[Uk] = null !== (Dk = null !== Ak && void 0 !== Ak ? Ak : Tk.userInput.initialValue) && void 0 !== Dk ? Dk : "";
              return;
            case "color":
              var bk, Ik, dk;
              if ((null === wk || void 0 === wk ? void 0 : wk.userInput) !== Tk.userInput) Qk[Uk] = null !== (bk = null !== (Ik = Tk.userInput.initialValue) && void 0 !== Ik ? Ik : Ak) && void 0 !== bk ? bk : "#000000";
              else Qk[Uk] = null !== (dk = null !== Ak && void 0 !== Ak ? Ak : Tk.userInput.initialValue) && void 0 !== dk ? dk : "#000000";
              return;
            case "player": {
              const kk = (0, Ww.i)(rk, Yk, Tk.userInput);
              return void(Ak && kk.includes(Ak) ? Qk[Uk] = Ak : Qk[Uk] = kk.length > 0 ? kk[0] : null)
            }
          }
        };
      for (const ck in kk)
        for (const jk in kk[ck].items) {
          var Tk;
          const rk = kk[ck].items[jk];
          wk(ck, jk, null === (Tk = Rk[ck]) || void 0 === Tk ? void 0 : Tk.items[jk], rk)
        }
      return Qk
    }
    const hy = (0, rk.memo)((function(kk) {
      let {
        show: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), Yk = (0, Or.h)("players", Oy), Qk = (0, Or.h)("players", My), wk = (0, AT.d)(), [ck, Ak] = (0, rk.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: iy.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Ck = (0, rk.useRef)(""), Ek = (0, rk.useRef)(null), Lk = (0, rk.useRef)(0), Bk = (0, rk.useRef)(void 0), Ik = (0, rk.useRef)(null), dk = (0, rk.useRef)(ck), lk = (0, rk.useRef)(null), Sk = (0, rk.useRef)(!1), qk = ck.redDotInfo.anyCategoryHasRedDots(), [nk, Kk] = (0, rk.useState)(null), ak = (0, rk.useRef)(!1);
      let pk = !1,
        zk = 0,
        Fk = 0;
      if (ck.currencyAmounts) {
        for (const kk in ck.currencyAmounts) {
          var Hk;
          const Rk = ck.currencyAmounts[kk];
          Rk.hidden || (zk++, (null === (Hk = Rk.subtext) || void 0 === Hk ? void 0 : Hk.length) > 0 && Fk++)
        }
        pk = zk + Fk > 4
      }(0, rk.useEffect)((() => {
        oY.l.EA("showShopIconRedDot", qk, !0)
      }), [qk]), (0, rk.useEffect)((() => {
        Uk.gameBridge.send("setShopOpen", Rk), Rk || (clearTimeout(Bk.current), Ak((kk => kk.awaitingPurchase ? {
          ...kk,
          awaitingPurchase: !1
        } : kk)))
      }), [Rk]), (0, rk.useEffect)((() => () => {
        Uk.gameBridge.send("setShopOpen", !1), clearTimeout(Bk.current)
      }), []), (0, rk.useEffect)((() => {
        var kk;
        dk.current = ck, (0, yy.d)((null !== (kk = lk.current) && void 0 !== kk ? kk : ck).shopInfo, ck.currencyAmounts)
      }), [ck]), (0, rk.useEffect)((() => {
        if (null === nk) return;
        return (0, yT.c)("pointerdown", (kk => {
          const Rk = kk.target;
          null !== Rk && void 0 !== Rk && Rk.closest(".ShopItem") || Kk(null)
        }))
      }), [nk]);
      const Zk = kk => {
          Ak((Rk => ({
            ...Rk,
            ...kk
          })))
        },
        tk = kk => {
          var Rk;
          clearTimeout(null === (Rk = ck.onBoughtInfo) || void 0 === Rk ? void 0 : Rk.timeout);
          const jk = setTimeout((() => {
            Zk({
              onBoughtInfo: null
            })
          }), ET.e);
          Ck.current = kk, Zk({
            onBoughtInfo: {
              text: kk,
              timeout: jk,
              categoryKey: Ek.current
            }
          })
        },
        Xk = kk => {
          const Rk = Py(kk, ck, !0);
          return (0 === Object.keys(Rk.shopInfo).length || Sk.current && !(0, wy.x)(Rk.shopInfo)) && Gk.g.closePage(bk.r.SHOP), {
            ...Rk,
            userInputsPerItem: my(Rk.shopInfo, ck.shopInfo, ck.userInputsPerItem, Yk, Qk)
          }
        },
        xk = () => {
          var kk;
          return null !== (kk = lk.current) && void 0 !== kk ? kk : ck
        },
        Jk = kk => {
          const Rk = xk(),
            jk = Py(kk, Rk, !1);
          lk.current = jk, (0, yy.d)(jk.shopInfo, dk.current.currencyAmounts);
          const rk = jk.redDotInfo.anyCategoryHasRedDots();
          rk !== Rk.redDotInfo.anyCategoryHasRedDots() && oY.l.EA("showShopIconRedDot", rk, !0)
        },
        Nk = () => {
          const kk = lk.current;
          null !== kk && (lk.current = null, Ak((Rk => {
            const jk = my(kk.shopInfo, Rk.shopInfo, Rk.userInputsPerItem, Yk, Qk);
            return {
              ...Rk,
              ...kk,
              userInputsPerItem: jk
            }
          })))
        },
        vk = (kk, Rk, jk) => {
          const rk = ck.selectedCategoryKey,
            Yk = Vy(rk, kk),
            Qk = null !== jk && void 0 !== jk ? jk : ck.userInputsPerItem[Yk],
            wk = {
              categoryKey: rk,
              itemKey: kk,
              userInput: Qk
            };
          if (Ek.current = rk, Rk.isRewardedAd) {
            if (Date.now() - Lk.current < 5e3) return;
            (0, or.ob)((() => {
              var jk, rk, Qk;
              console.log("bought rewarded ad");
              const Tk = lk.current,
                ck = (null !== Tk && void 0 !== Tk ? Tk : dk.current).shopInfo,
                yk = wk.categoryKey ? null === (jk = ck[wk.categoryKey]) || void 0 === jk ? void 0 : jk.items[kk] : null;
              if (!yk || !yk.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (rk = Rk.userInput) || void 0 === rk ? void 0 : rk.type) === (null === yk || void 0 === yk || null === (Qk = yk.userInput) || void 0 === Qk ? void 0 : Qk.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Ak,
                userInputsPerItem: Ck
              } = dk.current, Ek = Vk.current;
              wk.userInput = (null === Tk ? Ck : my(Tk.shopInfo, Ak, Ck, Ek.playerIds, Ek.localPlayerId))[Yk], Uk.gameBridge.send("buyShopItem", wk), Rk.onBoughtMessage && tk(Rk.onBoughtMessage)
            })), Lk.current = Date.now()
          } else {
            Uk.gameBridge.send("buyShopItem", wk), Zk({
              awaitingPurchase: !0
            }), clearTimeout(Bk.current), Bk.current = setTimeout((() => {
              Ik.current = null, Zk({
                awaitingPurchase: !1
              })
            }), 1e3);
            const kk = (0, Ww.d)(Rk, Qk);
            if (Ik.current = null, !isNaN(kk) && (0, ET.j)(ck.currencyAmounts, Rk.currency)) {
              0 !== kk && (Ik.current = {
                currency: Rk.currency,
                amountBefore: ck.currencyAmounts[Rk.currency].amount
              });
              const jk = {
                ...ck.currencyAmounts
              };
              jk[Rk.currency].amount -= kk, Zk({
                currencyAmounts: jk
              })
            }
            Rk.onBoughtMessage && tk(Rk.onBoughtMessage)
          }
        },
        fk = (kk, Rk) => {
          if (null === Rk || !kk.shopInfo[Rk]) return kk;
          let jk = kk.redDotInfo;
          return jk.categoryHasRedDot(Rk) && (jk.updateCategoryRedDot(Rk, !1), jk = jk.shallowCopy()), {
            ...kk,
            selectedCategoryKey: Rk,
            redDotInfo: jk
          }
        },
        ik = kk => {
          Nk(), Ak((Rk => fk(Rk, kk)))
        };
      (0, Dk.e)(UT.i, (() => {
        Nk(), Ak((kk => {
          const Rk = (0, UT.m)((0, wy.p)(kk.shopInfo), kk.selectedCategoryKey, (Rk => (0, UT.h)(kk.shopInfo[Rk].items)));
          return Rk === kk.selectedCategoryKey ? kk : fk(kk, Rk)
        }))
      })), (0, Dk.e)("showShopFromServer", (kk => {
        let {
          toggle: jk,
          nY: rk
        } = kk;
        const Yk = 0 !== Object.keys(xk().shopInfo).length;
        rk && ik(rk), !Yk || jk && Rk ? Gk.g.closePage(bk.r.SHOP) : Gk.g.openPage(bk.r.SHOP)
      })), (0, Dk.e)(ET.m, (kk => {
        ik(kk), Gk.g.openPage(bk.r.SHOP)
      })), (0, Dk.e)("closeShopOnDamaged", (() => {
        Rk && Gk.g.close()
      })), (0, Dk.e)("overShopInfo", (kk => {
        tk(kk)
      })), (0, Tk.h)("currencyAmounts", (kk => {
        var Rk;
        const jk = Ik.current;
        jk && (null === kk || void 0 === kk || null === (Rk = kk[jk.currency]) || void 0 === Rk ? void 0 : Rk.amount) === jk.amountBefore ? Zk({
          currencyAmounts: kk
        }) : (Ik.current = null, Zk({
          currencyAmounts: kk,
          awaitingPurchase: !1
        }))
      })), (0, Tk.h)("shopInfo", (kk => {
        Rk ? Zk({
          ...Xk(kk),
          awaitingPurchase: !1
        }) : Jk(kk)
      })), (0, rk.useLayoutEffect)((() => {
        Rk && (Sk.current = (0, wy.x)(xk().shopInfo), Nk())
      }), [Rk]);
      const Vk = (0, rk.useRef)({
        playerIds: Yk,
        localPlayerId: Qk
      });
      (0, rk.useEffect)((() => {
        Vk.current.playerIds === Yk && Vk.current.localPlayerId === Qk || (Vk.current = {
          playerIds: Yk,
          localPlayerId: Qk
        }, Rk ? Ak((kk => {
          const Rk = Xk(kk.shopInfo);
          return {
            ...kk,
            ...Rk
          }
        })) : Jk(xk().shopInfo))
      }), [Yk, Qk]);
      const sk = ck.selectedCategoryKey,
        uk = (0, Bc.i)(),
        Pk = (kk, Rk) => (0, ET.i)(ck.currencyAmounts, kk, Rk),
        mk = (kk, Rk) => {
          var jk, rk, Yk;
          const Qk = Vy(sk, kk),
            wk = ck.shopInfo[sk].items[kk],
            Tk = uk ? wk : function(kk) {
              var Rk, jk, rk, Yk, Qk;
              const wk = kk.ifHyperRankUnsold;
              if (!wk) return kk;
              return {
                ...kk,
                canBuy: null !== (Rk = wk.canBuy) && void 0 !== Rk ? Rk : kk.canBuy,
                buyButtonText: null !== (jk = wk.buyButtonText) && void 0 !== jk ? jk : kk.buyButtonText,
                customTitle: null !== (rk = wk.customTitle) && void 0 !== rk ? rk : kk.customTitle,
                description: null !== (Yk = wk.description) && void 0 !== Yk ? Yk : kk.description,
                hidden: null !== (Qk = wk.hidden) && void 0 !== Qk ? Qk : kk.hidden
              }
            }(wk);
          if (Tk.hidden) return null;
          const yk = ck.userInputsPerItem[Qk],
            Uk = (0, Ww.d)(Tk, yk),
            Ak = Pk(Tk, Uk),
            Ck = Tk.enchant,
            Ek = Ck ? (0, lj.Ab)(null !== (jk = Tk.customTitle) && void 0 !== jk ? jk : kk, {
              colour: lj.qb[Ck.tier]
            }) : null !== (rk = Tk.customTitle) && void 0 !== rk ? rk : kk,
            Gk = Rk => {
              const jk = null !== Rk && void 0 !== Rk ? Rk : yk,
                rk = void 0 !== Rk ? (0, Ww.d)(Tk, Rk) : Uk;
              Pk(Tk, rk) && null !== jk && vk(kk, Tk, Rk);
              let Yk = ck.redDotInfo;
              Yk.itemHasRedDot(sk, kk) && (Yk.updateItemRedDot(sk, kk, !1), Yk = Yk.shallowCopy()), Zk({
                redDotInfo: Yk
              })
            };
          return Tk.hyperRankOffer && !Tk.userInput ? (0, cj.jsx)(TT.c, {
            title: Ek,
            buttonText: Tk.buyButtonText,
            onClick: () => {
              Gk()
            }
          }, Qk) : (0, cj.jsxs)(wr.b, {
            level: 3,
            size: "medium",
            interactive: !Tk.userInput && Ak,
            className: Yr()("ShopItem", {
              ShopItemNoInput: !Tk.userInput,
              ShopItemNoInputCanBuy: !Tk.userInput && Ak,
              ShopItemNoInputSelected: Tk.isSelected,
              ShopItemEnchant: !!Ck
            }),
            "data-pad-focusable": !Tk.userInput || void 0,
            "data-pad-unavailable": !Tk.userInput && !Ak || void 0,
            "data-pad-repeat": null !== (Yk = (0, UT.d)(Tk)) && void 0 !== Yk ? Yk : void 0,
            "data-pad-repeat-wait": ck.awaitingPurchase || void 0,
            onClick: () => {
              if (Ck && ak.current) {
                if (nk !== Qk) return void Kk(Qk);
                Kk(null)
              }
              Tk.userInput || Gk()
            },
            onPointerDown: kk => {
              Ck && (ak.current = (0, Mw.p)(kk))
            },
            onPointerEnter: kk => {
              Ck && !(0, Mw.p)(kk) && Kk(Qk)
            },
            onPointerLeave: kk => {
              Ck && !(0, Mw.p)(kk) && Kk((kk => kk === Qk ? null : kk))
            },
            style: {
              zIndex: Object.keys(ck.shopInfo[sk].items).length - Rk
            },
            children: [ck.redDotInfo.itemHasRedDot(sk, kk) && (0, cj.jsx)(YT.d, {
              top: "-6px",
              right: "-6px"
            }), Tk.badge && (0, cj.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, cj.jsx)("div", {
                className: Yr()("ShopBadgeMain", Tk.badge.type),
                children: (0, cj.jsx)(wT.e, {
                  text: Tk.badge.text
                })
              })
            }), (0, cj.jsx)("div", {
              className: "ShopItemLeft",
              children: Tk.image && (0, cj.jsx)(jT, {
                item: Tk,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, cj.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, cj.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, cj.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, cj.jsx)(wT.e, {
                    text: Ek
                  })
                }), (0, cj.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, cj.jsx)(wT.e, {
                    text: Tk.description
                  })
                })]
              }), Tk.userInput && (0, cj.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: kk => {
                  kk.stopPropagation()
                },
                children: [(0, cj.jsx)(ey, {
                  item: Tk,
                  currInput: yk,
                  updateInput: Rk => {
                    ((kk, Rk, jk) => {
                      const rk = Vy(kk, Rk),
                        Yk = {
                          ...ck.userInputsPerItem
                        };
                      Yk[rk] = jk, Zk({
                        userInputsPerItem: Yk
                      })
                    })(sk, kk, Rk)
                  },
                  onSubmit: kk => {
                    Gk(kk)
                  }
                }), ("dropdown" !== Tk.userInput.type || !Tk.userInput.autoSubmit) && (0, cj.jsx)(Rj.d, {
                  className: "ItemCostButton",
                  disabled: !Ak && null !== yk,
                  onClick: () => {
                    Gk()
                  },
                  children: (0, cj.jsx)(gy, {
                    item: Tk,
                    cost: Uk,
                    currencyAmounts: ck.currencyAmounts
                  })
                })]
              })]
            }), !Tk.userInput && (0, cj.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, cj.jsx)(gy, {
                item: Tk,
                cost: Uk,
                currencyAmounts: ck.currencyAmounts
              })
            }), Ck && nk === Qk && (0, cj.jsxs)(wr.b, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, cj.jsx)(wT.e, {
                text: Ek
              }), (0, cj.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, cj.jsx)(wT.e, {
                  text: (0, Ow.c)("", Ck.enchantments, Ck.enchantmentData)
                })
              })]
            })]
          }, Qk)
        },
        hk = function(kk) {
          for (const Rk in kk)
            if (kk[Rk].smp) return !0;
          return !1
        }(ck.shopInfo),
        gk = tT(ck.shopInfo, sk),
        ek = function(kk, Rk) {
          var jk;
          return !!Rk && !(null === (jk = kk[Rk]) || void 0 === jk || !jk.loadout)
        }(ck.shopInfo, sk),
        Wk = () => {
          (0, CT.g)({
            page: (0, CT.e)(),
            source: "shop"
          })
        },
        Ok = (0, wy.x)(ck.shopInfo),
        Mk = Ok && Rk,
        kR = () => {
          var kk, jk;
          return (0, cj.jsxs)(cj.Fragment, {
            children: [(null === (kk = ck.shopInfo[sk]) || void 0 === kk ? void 0 : kk.description) && (0, cj.jsx)(wr.b, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, cj.jsx)(wT.e, {
                text: ck.shopInfo[sk].description
              })
            }), Rk && (0, cj.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, ET.n)(null === (jk = ck.shopInfo[sk]) || void 0 === jk ? void 0 : jk.items).map(((kk, Rk) => mk(kk, Rk)))
            })]
          })
        },
        RR = (0, cj.jsx)("div", {
          className: Yr()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== ck.onBoughtInfo
          }),
          children: (0, cj.jsx)(wT.e, {
            text: Ck.current
          })
        });
      return (0, cj.jsxs)(gw.e, {
        className: Yr()("Menu ShopBody", {
          ShopBodyBedwars: Mk
        }),
        show: Rk,
        children: [Mk && ck.shopInfo[sk] && (0, cj.jsx)(vy, {
          shopInfo: ck.shopInfo,
          selectedCategoryKey: sk,
          selectCategory: ik,
          buy: vk,
          canAfford: Pk,
          currencyAmounts: ck.currencyAmounts,
          awaitingPurchase: ck.awaitingPurchase,
          message: RR,
          renderCategoryRows: kR,
          manageLobby: wk ? Wk : null
        }), 0 !== Object.keys(ck.shopInfo).length && !Ok && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, cj.jsx)(QT.d, {
              items: xc(ck.shopInfo).map((kk => {
                var Rk;
                return kk === oc ? {
                  id: kk,
                  title: jk("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: kk,
                  title: jk(null !== (Rk = ck.shopInfo[kk].customTitle) && void 0 !== Rk ? Rk : kk),
                  redDot: ck.redDotInfo.categoryHasRedDot(kk)
                }
              })),
              link: wk ? {
                faIcon: "users-gear",
                title: jk("lobbyManageEntry:manageLobby"),
                onClick: Wk
              } : void 0,
              selectedItemId: ek ? oc : sk,
              onClick: kk => {
                kk !== oc ? ik(kk) : ek || ik(tc(ck.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, UT.f)(sk)
            }), (0, cj.jsx)("div", {
              className: "MenuSideBarFooter",
              children: ck.currencyAmounts && Object.keys(ck.currencyAmounts).map((kk => {
                const jk = ck.currencyAmounts[kk];
                return jk.hidden ? null : (0, cj.jsx)(fy, {
                  currency: kk,
                  info: jk,
                  smaller: pk,
                  show: Rk
                }, kk)
              }))
            })]
          }), (0, cj.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [hk && (0, cj.jsx)(Fc, {
              show: Rk,
              shopInfo: ck.shopInfo,
              selectedCategoryKey: sk,
              buy: (kk, Rk, jk) => {
                vk(kk, Rk, jk)
              },
              canAfford: Pk,
              message: ck.onBoughtInfo
            }), ek && Rk && (0, cj.jsxs)(cj.Fragment, {
              children: [RR, (0, cj.jsx)(Wc, {
                shopInfo: ck.shopInfo,
                selectedCategoryKey: sk,
                selectCategory: ik,
                buy: vk,
                canAfford: Pk,
                currencyAmounts: ck.currencyAmounts
              })]
            }), null === gk && !ek && (0, cj.jsxs)(cj.Fragment, {
              children: [RR, (0, cj.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, cj.jsx)("div", {
                  className: "ShopItemsInner",
                  children: kR()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function gy(kk) {
      let {
        item: Rk,
        cost: jk,
        currencyAmounts: rk
      } = kk;
      const Yk = !isNaN(jk) && 0 !== jk && (0, ET.j)(rk, Rk.currency);
      let Qk = null;
      return Rk.buyButtonText ? Qk = Rk.buyButtonText : Yk ? (Qk = jk, Rk.sell && (Qk = -1 * jk), Qk = Qk.toString()) : 0 === jk ? Qk = "Free" : Rk.isRewardedAd && (Qk = "Watch ad"), (0, Bk.B)(Qk) || " " === Qk ? null : (0, cj.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Yk && (0, cj.jsx)("div", {
          style: {
            color: rk[Rk.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, cj.jsx)(uc, {
            iconName: rk[Rk.currency].icon
          })
        }), (0, cj.jsx)("div", {
          className: "BuyItemCost",
          children: (0, cj.jsx)(wT.e, {
            text: Qk
          })
        })]
      })
    }

    function ey(kk) {
      let {
        item: Rk,
        currInput: jk,
        updateInput: Yk,
        onSubmit: Qk
      } = kk;
      const {
        t: wk
      } = (0, yk.D)(), Tk = (0, rk.useRef)(null);
      if ((0, rk.useEffect)((() => {
          const kk = Tk.current;
          kk && kk.value !== jk && document.activeElement !== kk && (kk.value = null !== jk && void 0 !== jk ? jk : "")
        }), [jk]), !Rk.userInput) return null;
      let Uk = Rk.userInput;
      if (ck.featureFlags.sanitizeShopInput && "text" === Rk.userInput.type && (Uk = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Uk.type || "number" === Uk.type) {
        var Ak, Ck;
        console.assert(void 0 !== jk, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Rk)}`);
        const kk = "text" === Uk.type && Uk.wordCharsOnly;
        return (0, cj.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, cj.jsx)(Yj.d, {
            className: "ShopItemUserInputText",
            placeholderText: wk(Uk.placeholderText),
            defaultValue: jk,
            domRef: Tk,
            onValueChange: (Rk, jk) => {
              !0 === kk && (Rk = (0, ER.fb)(Rk)), Tk.current.value = Rk, Yk(Rk)
            },
            onEnter: Qk,
            type: Uk.type
          }, (null !== (Ak = Uk.initialValue) && void 0 !== Ak ? Ak : "") + (null !== (Ck = Uk.placeholderText) && void 0 !== Ck ? Ck : ""))
        })
      }
      if ("dropdown" === Uk.type) {
        console.assert(void 0 !== jk, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Rk)}`);
        const kk = Uk.autoSubmit;
        return (0, cj.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, cj.jsx)(er.c, {
            revealOnOpen: !0,
            options: Uk.dropdownOptions.map((kk => (0, Ww.e)(kk))),
            value: jk,
            onChange: Rk => {
              let {
                value: jk
              } = Rk;
              Yk(jk), kk && Qk(jk)
            }
          })
        })
      }
      return "player" === Uk.type ? (0, cj.jsx)(Wy, {
        userInput: Uk,
        currInput: jk,
        updateInput: Yk
      }) : "color" === Uk.type ? (0, cj.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, cj.jsx)("input", {
          type: "color",
          value: jk,
          onChange: kk => {
            Yk(kk.target.value)
          }
        })
      }) : null
    }

    function Wy(kk) {
      let {
        userInput: Rk,
        currInput: jk,
        updateInput: rk
      } = kk;
      const Yk = (0, Or.i)("players"),
        Qk = (0, Or.i)("hiddenPlayerNames"),
        wk = (0, Ww.i)(Yk.ids, Yk.localId, Rk);
      return (0, cj.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, cj.jsx)(er.c, {
          revealOnOpen: !0,
          options: wk.map((kk => {
            const {
              name: Rk
            } = Yk.byId[kk];
            return {
              value: kk,
              label: null === Rk ? "" : (0, cT.e)(Rk, Qk)
            }
          })),
          value: jk,
          onChange: kk => {
            let {
              value: Rk
            } = kk;
            rk(Rk)
          }
        })
      })
    }

    function Oy(kk) {
      let {
        ids: Rk
      } = kk;
      return Rk
    }

    function My(kk) {
      let {
        localId: Rk
      } = kk;
      return Rk
    }
    var kU = jk(38606),
      RU = jk(39140),
      jU = jk(38898);
    const rU = (0, rk.lazy)((() => Promise.resolve().then((() => jk(7281))).then((kk => kk.inGameUiLoaded().then((() => ({
        default: kk.Lobbyleaderboard
      }))))))),
      YU = (0, rk.lazy)((() => jk.e(333).then((() => jk(44755))).then((kk => ({
        default: kk.LobbyManageView
      })))));

    function QU(kk) {
      let {
        show: Rk
      } = kk;
      return Rk ? (0, cj.jsx)(wU, {}) : null
    }

    function wU() {
      const {
        t: kk
      } = (0, yk.D)(), Rk = (0, AT.d)();
      return (0, cj.jsxs)(rk.Suspense, {
        fallback: (0, cj.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, cj.jsx)(rj.c, {})
        }),
        children: [Rk && (0, cj.jsx)(YU, {
          leaderboard: (0, cj.jsx)(rU, {})
        }), !Rk && (0, cj.jsxs)(kj.b, {
          bleed: !0,
          children: [(0, cj.jsx)(jU.e, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: kk("general:lobby")
            }],
            value: "lobby",
            ariaLabel: kk("general:lobby"),
            onChange: () => {}
          }), (0, cj.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, cj.jsx)(RU.e, {}), (0, cj.jsx)(rU, {})]
          })]
        })]
      })
    }
    var TU = jk(1650),
      cU = jk(5105),
      yU = jk(4494);
    const UU = (0, yU.b)() ? {
      Label: (0, rk.lazy)((() => Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(324), jk.e(360), jk.e(359)]).then((() => jk(44668))).then((kk => ({
        default: kk.AchievementsTabLabel
      }))))),
      Shown: (0, rk.lazy)((() => Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(324), jk.e(360), jk.e(359)]).then((() => jk(44668))).then((kk => ({
        default: kk.AchievementsTabShown
      })))))
    } : null;
    const AU = UU && {
      Label: function(kk) {
        let {
          nameClassName: Rk
        } = kk;
        const {
          Label: jk
        } = UU;
        return (0, cj.jsx)(rk.Suspense, {
          fallback: null,
          children: (0, cj.jsx)(jk, {
            nameClassName: Rk
          })
        })
      },
      Shown: function(kk) {
        let {
          children: Rk
        } = kk;
        const {
          Shown: jk
        } = UU;
        return (0, cj.jsx)(rk.Suspense, {
          fallback: Rk,
          children: (0, cj.jsx)(jk, {
            children: Rk
          })
        })
      }
    };
    var CU = jk(38918),
      EU = jk(757),
      GU = jk(4895),
      LU = jk(5620),
      DU = jk(4260),
      bU = jk(1184),
      BU = jk(39149);
    const IU = {
      radius: 50,
      min: 36,
      max: 70
    };

    function dU() {
      const {
        userContext: kk
      } = (0, Qk.d)(), Rk = (0, rk.useRef)(null), jk = (0, LU.c)("pauseMenu"), Yk = (0, bU.g)("(max-aspect-ratio: 2/3)"), [wk, Tk] = (0, rk.useState)(!1), ck = (0, rk.useMemo)((() => {
        var Rk;
        return {
          name: kk === TR.NULL_USER_CONTEXT ? "" : kk.getPlayerName(),
          ranks: kk.getPlayerRanks(),
          nameColour: null !== (Rk = kk.getPlayerCosmetics().nameColour) && void 0 !== Rk ? Rk : EU.e
        }
      }), [kk]), yk = kk.getPlayerCosmetics(), Uk = JSON.stringify(yk);
      (0, rk.useEffect)((() => {
        var kk;
        null !== (kk = Rk.current) && void 0 !== kk && kk.isReady() && Rk.current.setAllCosmetics(yk)
      }), [Uk]);
      const Ak = (0, cj.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, cj.jsx)(DU.d, {
          cosmetics: yk
        })
      });
      return jk || wk ? (0, cj.jsx)("div", {
        className: "PauseMenuCharacter",
        children: Ak
      }) : (0, cj.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, cj.jsx)(GU.d, {
          ref: Rk,
          owner: "pauseMenu",
          nametag: ck,
          zoom: Yk ? void 0 : IU,
          loadingOutfit: yk,
          still: !(0, BU.w)(yk),
          onReady: () => {
            Rk.current.setAllCosmetics(yk)
          },
          onSetupFailed: () => {
            Tk(!0)
          }
        })
      })
    }
    var lU = jk(4357),
      SU = jk(39162);

    function qU(kk) {
      let {
        canInvite: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        shownLobbyName: rk
      } = (0, Or.i)("connectedGame"), Yk = (0, SU.c)();
      return (0, cj.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, cj.jsx)(nU, {
          gameTitle: Yk,
          lobbyName: rk
        }), Rk && (0, cj.jsxs)(Rj._, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: lU.f,
          children: [(0, cj.jsx)(jj.e, {
            name: "user-plus"
          }), jk("general:invite")]
        })]
      })
    }

    function nU(kk) {
      let {
        gameTitle: Rk,
        lobbyName: jk
      } = kk;
      const Yk = (0, rk.useRef)(null),
        [Qk, wk] = (0, rk.useState)("closed"),
        [Tk, ck] = (0, rk.useState)(!1);
      (0, rk.useLayoutEffect)((() => {
        const kk = Yk.current,
          Rk = new ResizeObserver((() => {
            const Rk = Array.from(kk.children).some((kk => kk.scrollWidth > kk.clientWidth));
            ck(Rk), Rk || wk("closed")
          }));
        return Rk.observe(kk), () => {
          Rk.disconnect()
        }
      }), [Rk, jk]);
      const yk = "closed" !== Qk && Tk;
      return (0, cj.jsxs)("div", {
        className: Yr()("PauseMenuGameNames", {
          Expandable: Tk
        }),
        ...Tk ? (0, Rj.hb)() : {},
        "aria-expanded": Tk ? "open" === Qk : void 0,
        onClick: Tk ? () => {
          wk("open" === Qk ? "closing" : "open")
        } : void 0,
        children: [(0, cj.jsxs)("div", {
          ref: Yk,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === Qk || void 0,
          children: [(0, cj.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === Rk && (0, cj.jsx)(rj.c, {}), Rk]
          }), jk && (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, cj.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: jk
            })]
          })]
        }), yk && (0, cj.jsxs)("div", {
          className: Yr()("PauseMenuGameNamesFull", {
            Closing: "closing" === Qk
          }),
          onAnimationEnd: () => {
            "closing" === Qk && wk("closed")
          },
          children: [(0, cj.jsxs)("div", {
            children: [null === Rk && (0, cj.jsx)(rj.c, {}), Rk]
          }), jk && (0, cj.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: jk
          })]
        })]
      })
    }
    var KU = jk(1432),
      aU = jk(1409),
      pU = jk(4076),
      zU = jk(4541);

    function FU() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, Ik.isDiscordClient)() ? (0, cj.jsx)(Rj.T, {
        onClick: () => {
          (0, or.r)()
        },
        children: (0, cj.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, cj.jsx)(jj.e, {
            name: "right-from-bracket"
          }), kk("settingsMenu:exitGame")]
        })
      }) : null
    }

    function HU() {
      const {
        t: kk
      } = (0, yk.D)(), {
        userContext: Rk,
        isUserContextUpdating: jk
      } = (0, Qk.d)(), rk = (0, bj.k)({
        enabled: !jk && !Rk.isLoggedIn()
      });
      return null === rk || 0 === rk.length ? null : (0, cj.jsx)(Rj.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          Gk.g.openAccountSettings()
        },
        children: (0, cj.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, cj.jsx)(jj.e, {
            name: "triangle-exclamation"
          }), kk("auth:login")]
        })
      })
    }

    function ZU() {
      const {
        t: kk
      } = (0, yk.D)(), {
        userContext: Rk,
        isUserContextUpdating: jk
      } = (0, Qk.d)();
      return jk ? null : (0, cj.jsx)(Rj.d, {
        padKey: "pauseMenu-profile",
        touchPressOn: "pointerup",
        onClick: () => {
          (0, zU.d)(Rk)
        },
        children: (0, cj.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, cj.jsx)(jj.e, {
            name: "user"
          }), (0, cj.jsx)("span", {
            className: "PauseMenuIconName",
            children: kk("general:profile")
          })]
        })
      })
    }

    function oU() {
      const {
        userContext: kk
      } = (0, Qk.d)(), Rk = kk.getPlayerCosmetics().profileEffect, jk = Rk ? pU.g[Rk] : void 0;
      return (0, cj.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [jk && (0, cj.jsx)(jk, {
          simple: !0
        }), (0, KU.e)().motion && (0, cj.jsx)(aU.c, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var tU = jk(4547);

    function XU() {
      return (0, cj.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function xU() {
      const kk = (0, uj.O)(),
        {
          view: Rk
        } = (0, DY.B)();
      return {
        shown: (0, DY.q)(Rk),
        badge: null !== kk && void 0 !== kk ? kk : "ready" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) ? "dot" : null
      }
    }

    function JU(kk) {
      let {
        badge: Rk
      } = kk;
      return (0, cj.jsxs)(cj.Fragment, {
        children: ["new" === Rk && (0, cj.jsx)(XU, {}), "dot" === Rk && (0, cj.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var NU = jk(4298),
      vU = jk(12554);

    function fU() {
      const {
        gameState: kk
      } = (0, Ek.p)(["gameState"]), Rk = (0, Tk.i)("lobbyLeaderboardInfo"), jk = (0, Tk.i)("lobbyManage");
      return (0, vU.f)(kk, {
        lobbyLeaderboardInfo: Rk,
        lobbyManage: jk
      })
    }

    function iU(kk) {
      let {
        action: Rk
      } = kk;
      const {
        isTouchScreen: jk
      } = (0, Ek.p)(["isTouchScreen"]), rk = (0, qk.z)();
      return jk && !rk ? null : (0, cj.jsx)(NQ.e, {
        className: "PauseMenuKey",
        noaAction: Rk,
        padHidesKey: !0
      })
    }

    function VU(kk) {
      let {
        page: Rk,
        icon: jk,
        Button: rk = Rj.d,
        className: Yk,
        title: Qk,
        analyticsClick: wk,
        padDefaultFocus: Tk,
        children: ck
      } = kk;
      return (0, cj.jsx)(rk, {
        className: Yk,
        title: Qk,
        analyticsClick: wk,
        padDefaultFocus: Tk,
        padKey: `pauseMenu-${Rk}`,
        touchPressOn: "pointerup",
        onClick: () => {
          Gk.g.openPage(Rk)
        },
        children: (0, cj.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, cj.jsx)(jj.e, {
            name: jk
          }), ck]
        })
      })
    }

    function sU(kk) {
      let {
        icon: Rk,
        name: jk,
        padKey: rk,
        className: Yk,
        analyticsClick: Qk,
        onClick: wk,
        children: Tk
      } = kk;
      return (0, cj.jsxs)(Rj._, {
        className: Yr()("PauseMenuIconButton", Yk),
        title: jk,
        analyticsClick: Qk,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: rk,
        onClick: wk,
        children: [(0, cj.jsx)(jj.e, {
          name: Rk
        }), jk && (0, cj.jsx)("span", {
          className: "VisuallyHidden",
          children: jk
        }), Tk && (0, cj.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: Tk
        })]
      })
    }

    function uU(kk) {
      let {
        page: Rk,
        labelled: jk = !1,
        ...rk
      } = kk;
      return jk ? (0, cj.jsxs)(VU, {
        page: Rk,
        icon: rk.icon,
        className: rk.className,
        title: rk.name,
        analyticsClick: rk.analyticsClick,
        children: [rk.name && (0, cj.jsx)("span", {
          className: "PauseMenuIconName",
          children: rk.name
        }), rk.children]
      }) : (0, cj.jsx)(sU, {
        ...rk,
        padKey: `pauseMenu-${Rk}`,
        onClick: () => {
          Gk.g.openPage(Rk)
        }
      })
    }

    function PU(kk) {
      let {
        show: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        gameState: rk
      } = (0, Ek.p)(["gameState"]), Yk = (0, iw.l)(), Qk = xU(), wk = (0, NU.A)().length > 0, Uk = !!(0, Tk.i)("canCustomiseChar"), Ak = (0, NU.x)(), Ck = fU(), Lk = (0, NU.t)(), Dk = "inGame" === rk, Bk = !Dk || Uk, Ik = AU && (0, cj.jsx)(uU, {
        page: bk.C,
        icon: "trophy",
        labelled: !Dk,
        children: (0, cj.jsx)(AU.Label, {
          nameClassName: Dk ? "VisuallyHidden" : "PauseMenuIconName"
        })
      }), dk = Ik && AU && (0, cj.jsx)(AU.Shown, {
        children: Ik
      });
      return (0, cj.jsxs)("div", {
        className: Yr()("PauseMenuScroll", {
          PauseMenuHub: !Dk
        }),
        style: Rk ? void 0 : {
          display: "none"
        },
        children: [!Dk && (0, cj.jsx)(oU, {}), (0, cj.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, cj.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, cj.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, cj.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, cj.jsx)(rj.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), Dk && (0, cj.jsx)(qU, {
                canInvite: wk
              })]
            }), Dk && (0, cj.jsx)(Rj.j, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                Gk.g.close(), (0, TU.t)(TU.c)
              },
              children: (0, cj.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, cj.jsx)(jj.e, {
                  name: "play"
                }), jk("general:resume")]
              })
            }), Qk.shown && (0, cj.jsxs)(VU, {
              page: bk.r.COSMETIC_SHOP,
              icon: "store",
              Button: Rj.L,
              children: [jk("store:title"), (0, cj.jsx)(JU, {
                badge: Qk.badge
              })]
            }), (0, cj.jsx)(VU, {
              page: bk.r.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !Dk,
              children: jk("general:settings")
            }), Dk && (0, cj.jsx)(CU.c, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !Dk && (0, cj.jsx)(HU, {}), !Dk && (0, cj.jsx)(FU, {}), (0, cj.jsxs)("div", {
              className: Yr()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !Dk
              }),
              children: [!Dk && dk, Dk && ck.featureFlags.useSocialFeatures && (0, cj.jsx)(uU, {
                page: bk.r.SOCIAL,
                icon: "user-group",
                name: jk("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, cj.jsx)(tU.b, {})
              }), Yk && (0, cj.jsx)(uU, {
                page: bk.r.SEASON_PASS,
                icon: "ticket-perforated",
                name: Dk ? (0, cU.I)(jk, Yk.seasonId) : jk("seasonPass:title"),
                className: Yr()({
                  PauseMenuChristmasButton: !Dk && (0, KU.e)().theme
                }),
                labelled: !Dk
              }), Dk && dk, !Dk && (0, cj.jsx)(ZU, {}), Ck && (0, cj.jsx)(sU, {
                icon: NU.n.icon,
                name: jk("general:lobby"),
                padKey: `pauseMenu-${bk.r.LOBBY_LEADERBOARD}`,
                onClick: NU.n.open
              }), Dk && Ak && (0, cj.jsx)(sU, {
                icon: NU.r.icon,
                name: jk("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: NU.r.open
              }), Dk && Lk && (0, cj.jsx)(sU, {
                icon: Lk.icon,
                name: jk("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: Lk.open
              })]
            })]
          }), (0, cj.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [Rk && (0, cj.jsx)(dU, {}), Bk && (0, cj.jsxs)(VU, {
              page: bk.r.CUSTOMISATION,
              icon: "shirt",
              children: [jk("general:customize"), (0, cj.jsx)(iU, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    jk(4690);
    var mU = jk(5015),
      hU = jk(2080),
      gU = jk(4211),
      eU = jk(4712),
      WU = jk(1973),
      OU = jk(4860),
      MU = jk(4721),
      kA = jk(5060),
      RA = jk(3303),
      jA = jk(5219),
      rA = jk(3297),
      YA = jk(3125),
      QA = jk(38674);
    var wA = jk(3228),
      TA = jk(5203),
      cA = jk(5235),
      yA = jk(5175),
      UA = jk(2089),
      AA = jk(6585),
      CA = jk(6077),
      EA = jk(5607);

    function GA(kk) {
      let {
        wearer: Rk
      } = kk;
      return (0, cj.jsx)(EA.e, {
        className: "HyperRankShowcase",
        wearer: Rk,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var LA = jk(5138),
      DA = jk(3242);
    const bA = jk.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function BA() {
      (0, DA.j)(bA, {
        lowPriority: !1
      })
    }

    function IA() {
      const {
        t: kk
      } = (0, yk.D)(), [Rk, jk] = (0, rk.useState)("starting"), Yk = (0, rk.useRef)(null), Qk = (0, tr.e)(), wk = (0, rk.useRef)(null), Tk = (0, rk.useCallback)((() => {
        const kk = Yk.current;
        null !== kk.error && kk.load();
        const Rk = kk.play();
        wk.current = Rk, Rk.catch((kk => {
          (0, AA.c)("Failed to play Super Rank video", kk), Qk.current && wk.current === Rk && jk("failed")
        }))
      }), [Qk]);
      return (0, rk.useEffect)((() => {
        const kk = Yk.current;
        let Rk;

        function jk() {
          clearTimeout(Rk), Rk = setTimeout(Tk, 3e3)
        }
        return Tk(), kk.addEventListener("ended", jk), () => {
          clearTimeout(Rk), kk.removeEventListener("ended", jk)
        }
      }), [Tk]), (0, cj.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, cj.jsx)("video", {
          ref: Yk,
          src: `${wR.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: bA,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Rk,
          onPlaying: () => {
            jk("playing")
          },
          onError: () => {
            jk("failed")
          }
        }), ("failed" === Rk || "loading" === Rk) && (0, cj.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, cj.jsx)(Rj.d, {
            ariaLabel: kk("general:play"),
            loading: "loading" === Rk,
            onClick: () => {
              jk("loading"), Tk()
            },
            touchPressOn: "pointerup",
            children: (0, cj.jsx)(jj.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function dA(kk) {
      let {
        tierId: Rk,
        wearer: jk,
        onBack: rk,
        cta: Yk,
        recipient: Qk,
        afterCta: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), ck = "hyper" === (0, qj.o)(Rk).look;
      return (0, cj.jsxs)("div", {
        className: Yr()("StoreSuperRankDetail", {
          StoreHyperRankDetail: ck
        }),
        children: [(0, cj.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, cj.jsx)(Rj.c, {
            className: "StoreDetailBackButton",
            onClick: rk,
            padBack: !0,
            showPress: !0,
            children: Tk("general:back")
          }), (0, cj.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, cj.jsx)(qj.e, {
              tierId: Rk
            })
          }), Qk]
        }), (0, cj.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [ck && (0, cj.jsx)(GA, {
            wearer: jk
          }), !ck && (0, cj.jsx)(IA, {}), (0, cj.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [ck && (0, cj.jsx)(LA.e, {}), !ck && (0, cj.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, cj.jsx)(CA.b, {
                tierId: Rk
              })
            }), (0, cj.jsxs)("div", {
              className: "StoreTileActions",
              children: [Yk, wk]
            })]
          })]
        })]
      })
    }
    const lA = (0, rk.createContext)(!1);
    var SA = jk(5029);

    function qA() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, cj.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, cj.jsxs)("li", {
          children: [(0, cj.jsx)(jj.e, {
            name: "check"
          }), (0, cj.jsx)(yA.h, {
            text: kk("store:colourfulNames")
          })]
        }), (0, cj.jsxs)("li", {
          children: [(0, cj.jsx)(jj.e, {
            name: "check"
          }), kk("store:perkCapes")]
        }), (0, cj.jsxs)("li", {
          children: [(0, cj.jsx)(jj.e, {
            name: "check"
          }), kk("store:perkNoAdverts")]
        }), (0, cj.jsxs)("li", {
          children: [(0, cj.jsx)(jj.e, {
            name: "check"
          }), kk("store:perkFriends", {
            count: (0, aj.c)(["super"])
          })]
        })]
      })
    }

    function nA(kk, Rk) {
      return 1 === Rk ? kk("store:oneDayLeft") : kk("store:daysLeft", {
        days: Rk
      })
    }

    function KA(kk) {
      let {
        daysLeft: Rk,
        totalDays: jk,
        urgent: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), Qk = jk > 0 ? Math.min(1, Math.max(.03, Rk / jk)) : 1;
      return (0, cj.jsxs)("div", {
        className: Yr()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: rk
        }),
        children: [(0, cj.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: nA(Yk, Rk)
        }), (0, cj.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, cj.jsx)("i", {
            style: {
              width: 100 * Qk + "%"
            }
          })
        })]
      })
    }

    function aA(kk) {
      var Rk;
      let {
        state: jk,
        urgent: Yk,
        daysLeft: Qk,
        totalDays: wk,
        recipientHasSuperRank: Tk,
        busy: ck,
        highlight: Uk,
        onOpen: Ak,
        onAct: Ck,
        onNeedRecipient: Ek,
        wearer: Gk,
        live: Lk,
        portrait: Dk,
        half: bk = !1
      } = kk;
      const {
        t: Bk
      } = (0, yk.D)(), Ik = Date.now(), dk = (0, qj.t)(Ik), lk = "hyper" === dk.look, Sk = lk ? void 0 : BA, qk = (0, yA.l)(jk), nk = (0, qj.x)(Ik), {
        days: Kk
      } = nk.product, ak = Bk("store:recipientHasSuperRank", {
        giftDays: Kk
      }), pk = null === (Rk = kr("subscribed" === jk)) || void 0 === Rk ? void 0 : Rk.text, zk = lk && !qk && "subscribed" !== jk && "pending" !== jk && (0, mj.subscriptionsSold)(), [Fk, Hk] = (0, rk.useState)(!0), Zk = (0, rk.useContext)(lA), tk = (0, rk.useRef)(null);
      return (0, SA.e)(tk), (0, cj.jsx)(wr.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Yr()("StoreTile StoreSuperRankTile", {
          StoreTileGift: qk,
          StoreSuperRankTileUrgent: "recharge" === jk && Yk,
          StoreSuperRankTileWithChip: Tk,
          StoreSuperRankTileGiftReady: "gift" === jk,
          StoreHyperRankTile: lk,
          StoreHyperRankTileHalf: bk
        }),
        ...(0, yA.k)(Bk(dk.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Sk,
        onFocus: Sk,
        onClick: Ak,
        children: (0, cj.jsxs)("div", {
          className: "StoreTileClip",
          children: [lk && (0, cj.jsx)(EA.e, {
            className: "StoreHyperRankTileStage",
            wearer: Gk,
            active: Lk && !Zk,
            turnable: !0
          }), !lk && (0, cj.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${dk.artUrl})`
            }
          }), qk && (0, cj.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, cj.jsxs)("div", {
            className: "StoreTileContent",
            children: [Tk && (0, cj.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: ak,
              children: ak
            }), (0, cj.jsx)("div", {
              ref: tk,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, cj.jsx)(qj.e, {
                tierId: (0, nj.i)(Ik).id
              })
            }), qk && (0, cj.jsx)("div", {
              className: "StoreTilePitch",
              children: Bk("store:giftPitch", {
                days: Kk
              })
            }), "recharge" === jk && (0, cj.jsx)(KA, {
              daysLeft: Qk,
              totalDays: wk,
              urgent: Yk
            }), pk && (0, cj.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, cj.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: pk
              })
            }), lk && (0, cj.jsx)(LA.f, {
              portrait: Dk,
              summary: bk
            }), !lk && (0, cj.jsx)(qA, {}), (0, cj.jsxs)("div", {
              className: "StoreTileActions",
              children: [zk && (0, cj.jsx)(jr.b, {
                onOfferedChange: Hk
              }), (0, UA.d)(nk.product.tierId, Ik) && (0, cj.jsx)(yA.j, {
                state: jk,
                item: "superRank",
                price: nk.price,
                busy: ck,
                highlight: Uk,
                quiet: zk && Fk,
                onAct: Ck,
                onNeedRecipient: Ek
              }), "needsRecipient" === jk && (0, cj.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Bk("store:pickRecipientFirst")
              }), "recharge" === jk && Yk && (0, cj.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === Qk ? Bk("store:endsInOneDay") : Bk("store:endsInDays", {
                  days: Qk
                })
              })]
            })]
          })]
        })
      })
    }
    var pA = jk(2075),
      zA = jk(1388),
      FA = jk(1990),
      HA = jk(2082),
      ZA = jk(39173);

    function oA(kk) {
      let {
        character: Rk,
        drawn: jk,
        onDrawn: Yk
      } = kk;
      const Qk = (0, rk.useRef)(null);
      if ((0, rk.useContext)(lA)) return null;
      const wk = (0, ZA.d)(Rk);
      return (0, cj.jsx)("div", {
        className: Yr()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: jk
        }),
        children: (0, cj.jsx)(GU.d, {
          ref: Qk,
          framing: "store",
          turntableFromYaw: jk ? wk.yaw : null,
          loadingCover: jk,
          onReady: () => {
            var kk, jk;
            null === (kk = Qk.current) || void 0 === kk || kk.setOrbit(wk), null === (jk = Qk.current) || void 0 === jk || jk.setAllCosmetics(HA.d[Rk].cosmetics)
          },
          onDrawn: Yk
        })
      })
    }
    var tA = jk(4985),
      XA = jk(4989),
      xA = jk(4995),
      JA = jk(5119);
    const NA = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      vA = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function fA(kk) {
      var Rk;
      let {
        tile: jk,
        seasonPass: Yk,
        canGoLive: Qk,
        live: wk,
        busy: Tk,
        highlight: ck,
        onLiveStart: Uk,
        onLiveEnd: Ak,
        onOpen: Ck,
        onAct: Ek,
        onNeedRecipient: Gk
      } = kk;
      const {
        t: Lk
      } = (0, yk.D)(), {
        pack: Dk,
        state: bk
      } = jk, Bk = hU.c[Dk], Ik = (0, hU.g)(Dk), dk = (0, wA.m)(Dk), lk = OU.k[dk], Sk = vA.has(dk), {
        tier: qk
      } = Bk, nk = (0, xA.h)(Dk), Kk = "legendary" === qk || "mythic" === qk || "ultra" === qk, ak = (0, rk.useRef)(null);
      (0, FA.d)(ak, "epic" === qk || Kk || Sk);
      const [pk, zk] = (0, rk.useState)(!1);
      return !wk && pk && zk(!1), (0, cj.jsx)(wr.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: ak,
        className: Yr()("StoreCharacterCard", NA[qk], {
          StoreCharacterCardOwned: "owned" === bk || "recipientOwns" === bk,
          StoreCharacterCardGift: (0, yA.l)(bk),
          StoreCharacterCardItem: void 0 === Ik
        }),
        onPointerMove: kk => {
          "mouse" !== kk.pointerType || 0 === kk.movementX && 0 === kk.movementY || !Qk || wk || void 0 === Ik || Uk()
        },
        onPointerLeave: Ak,
        children: (0, cj.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, cj.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: lk && (0, cj.jsx)(lk, {
              simple: !0
            })
          }), Kk && (0, cj.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, cj.jsxs)(Lj.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, pA.i)({
              kind: "pack",
              pack: Dk
            }, Date.now()),
            "data-store-item": Dk,
            onClick: kk => {
              (0, zA.e)(kk) && (kk.preventDefault(), Ck())
            },
            children: [(0, cj.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, cj.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, cj.jsx)("div", {
                className: Yr()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: pk
                }),
                style: {
                  backgroundImage: `url(${(0,wA.u)(Dk)})`
                }
              }), wk && void 0 !== Ik && (0, cj.jsx)(oA, {
                character: Ik,
                drawn: pk,
                onDrawn: () => {
                  zk(!0)
                }
              })]
            }), (0, cj.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (Rk = Bk.displayName) && void 0 !== Rk ? Rk : Dk
            }), (0, cj.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, cj.jsx)(tA.d, {
                tier: qk
              }), nk && (0, cj.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, cj.jsx)(jj.e, {
                  name: "film"
                }), Lk("packPerks:badgeAnimated")]
              }), null !== Yk && (0, cU.L)(Yk, Dk) && (0, cj.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Lk("store:inBlockPass", {
                  emoji: Yk.emoji
                })
              })]
            })]
          }), (0, cj.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Sk && (0, cj.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, cj.jsx)(XU, {})
          }), (0, cj.jsx)(XA.c, {
            pack: Dk,
            iconOnly: !0,
            className: Yr()({
              PackAnimatedBadgeBelowOwned: "owned" === bk
            })
          }), "owned" === bk && (0, cj.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Lk("general:owned"),
            "aria-label": Lk("general:owned"),
            children: (0, cj.jsx)(jj.e, {
              name: "check"
            })
          }), (0, cj.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, cj.jsx)(yA.j, {
              state: bk,
              item: Dk,
              price: (0, gU.i)(Dk),
              busy: Tk,
              highlight: ck,
              onAct: Ek,
              onNeedRecipient: Gk
            })
          })]
        })
      })
    }

    function iA(kk) {
      let {
        tiles: Rk,
        busy: jk,
        highlightItem: Yk,
        onOpen: Qk,
        onAct: wk,
        onNeedRecipient: Tk,
        livePack: ck,
        setLivePack: yk
      } = kk;
      const [Uk] = (0, rk.useState)(YA.j), Ak = (0, JA.c)();
      return (0, cj.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Rk.map((kk => (0, cj.jsx)(fA, {
          tile: kk,
          seasonPass: Ak,
          canGoLive: !Uk,
          live: ck === kk.pack,
          busy: jk,
          highlight: Yk === kk.pack,
          onLiveStart: () => {
            yk(kk.pack)
          },
          onLiveEnd: () => {
            yk((Rk => Rk === kk.pack ? null : Rk))
          },
          onOpen: () => {
            Qk(kk.pack)
          },
          onAct: () => {
            wk(kk.pack)
          },
          onNeedRecipient: Tk
        }, kk.pack)))
      })
    }
    const VA = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      sA = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var uA = jk(817);
    const PA = new URLSearchParams(window.location.search).has("storeFeatured"),
      mA = PA || "featured" === uA.c.store_featured_v1;
    var hA = jk(7237),
      gA = jk(9980);
    const eA = (0, rk.memo)((function(kk) {
      let {
        offer: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        data: rk,
        failed: Yk
      } = (0, Cr.i)(), Qk = null !== rk || Yk, wk = null !== rk && rk.ownedCores > 0, Tk = wk ? Rj.e : Rj.j;
      return (0, cj.jsx)(wr.b, {
        level: 3,
        size: "medium",
        surface: "content",
        className: "StoreTile StoreMemberCoresTile",
        "data-store-item": "memberCores",
        children: (0, cj.jsxs)("div", {
          className: "StoreTileContent StoreMemberCoresContent",
          children: [(0, cj.jsxs)("div", {
            className: "StoreMemberCoresHead",
            children: [(0, cj.jsx)("div", {
              className: "StoreTilePitch StoreMemberCoresPitch",
              children: jk("memberCores:storePitch")
            }), (0, cj.jsx)("div", {
              className: Yr()("StoreTileActions", {
                StoreMemberCoresUnsettled: !Qk
              }),
              children: (0, cj.jsx)("div", {
                className: "StoreCta",
                children: (0, cj.jsx)(Tk, {
                  to: Lr.f,
                  analyticsClick: {
                    id: "store.member_cores",
                    value: wk ? "mine" : "get"
                  },
                  onClick: Gk.d,
                  children: (0, cj.jsxs)("span", {
                    className: "StoreCtaLabel",
                    children: [wk && jk("memberCores:title"), !wk && (0, cj.jsxs)(cj.Fragment, {
                      children: [(0, cj.jsx)(Br.f, {}), " ", jk("memberCores:fromMonthly", {
                        price: (0, br.f)(Rk.smallestPlan)
                      })]
                    })]
                  })
                })
              })
            })]
          }), (0, cj.jsx)(gA.e, {
            games: Rk.games,
            layout: "card",
            analyticsValue: "game",
            onClick: Gk.d
          })]
        })
      })
    }));
    var WA = jk(39190),
      OA = jk(4248),
      MA = jk(39195),
      kC = jk(4222),
      RC = jk(4235);

    function jC() {
      (0, RC.h)(), Kr()
    }

    function rC() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, cj.jsxs)(wr.b, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, cj.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, cj.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: MA.h,
            alt: "",
            draggable: !1
          }), (0, cj.jsx)(jj.e, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, cj.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: kk("giftCard:subline")
        }), (0, cj.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, cj.jsxs)(Rj.j, {
            className: "GiftCardStoreTileBuy",
            onClick: kC.c,
            ariaLabel: kk("giftCard:storeTileBuyLabel"),
            children: [kk("general:buy"), " ", (0, cj.jsx)(jj.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, cj.jsx)(Rj._, {
            className: "GiftCardStoreTileRedeem",
            onClick: jC,
            children: kk("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function YC() {
      const {
        t: kk
      } = (0, yk.D)(), Rk = (0, Ir.i)();
      return null === Rk ? null : (0, cj.jsxs)(cj.Fragment, {
        children: [(0, cj.jsx)(WA.b, {
          title: kk("memberCores:planName")
        }), (0, cj.jsx)(eA, {
          offer: Rk
        })]
      })
    }

    function QC(kk) {
      let {
        mountAtOnce: Rk,
        children: jk
      } = kk;
      const Yk = (0, rk.useRef)(null),
        [Qk, wk] = (0, rk.useState)(Rk),
        Tk = (0, hA.b)();
      return (0, rk.useLayoutEffect)((() => {
        const kk = Yk.current;
        kk && kk.getBoundingClientRect().top < kk.parentElement.getBoundingClientRect().bottom && wk(!0)
      }), []), Qk || Tk ? (0, cj.jsx)(cj.Fragment, {
        children: jk
      }) : (0, cj.jsx)("div", {
        ref: Yk
      })
    }

    function wC(kk) {
      const [Rk, jk] = (0, rk.useState)(null), [Yk, Qk] = (0, rk.useState)(kk.hidden);
      return Yk !== kk.hidden && (Qk(kk.hidden), kk.hidden || jk(null)), (0, cj.jsx)(lA.Provider, {
        value: kk.hidden,
        children: (0, cj.jsx)(TC, {
          ...kk,
          livePack: Rk,
          setLivePack: jk
        })
      })
    }
    const TC = (0, rk.memo)(cC, ((kk, Rk) => Rk.hidden));

    function cC(kk) {
      let {
        layout: Rk,
        livePack: jk,
        setLivePack: Yk,
        mountAtOnce: Qk,
        bundleGift: wk,
        superRankTotalDays: Tk,
        busy: ck,
        highlightItem: Uk,
        onOpen: Ak,
        onAct: Ck,
        onNeedRecipient: Ek,
        dailyDropTile: Gk,
        dealBanner: Lk,
        rankWearer: Dk,
        portrait: bk,
        memberCoresShown: Bk
      } = kk;
      const {
        t: Ik
      } = (0, yk.D)(), dk = (0, OA.q)(), lk = Rk.packs.filter((kk => void 0 === (0, hU.g)(kk.pack) && !(0, hU.m)(kk.pack))), Sk = Rk.packs.filter((kk => void 0 !== (0, hU.g)(kk.pack))), qk = Rk.packs.filter((kk => (0, hU.m)(kk.pack))), {
        featured: nk,
        rest: Kk
      } = mA ? function(kk, Rk) {
        const jk = new Map(kk.map((kk => [kk.pack, kk]))),
          rk = kk => kk.flatMap((kk => {
            const Rk = jk.get(kk);
            return Rk ? [Rk] : []
          })),
          Yk = rk(VA),
          Qk = Rk ? Yk.slice(0, Yk.length - Yk.length % 2) : Yk,
          wk = new Set([...VA, ...sA]),
          Tk = kk.filter((kk => !wk.has(kk.pack)));
        return {
          featured: Qk,
          rest: [...Yk.slice(Qk.length), ...rk(sA), ...Tk]
        }
      }(Sk, bk) : {
        featured: [],
        rest: Sk
      }, ak = nk.length > 0, pk = ak && null !== Rk.superRank && "hyper" === (0, qj.t)(Date.now()).look;
      (0, rk.useEffect)((() => {
        !PA && (0, uA.i)("store_featured_v1") && (0, uA.k)("store_featured_v1")
      }), []);
      const zk = null === jk,
        Fk = null !== Rk.superRank && (0, cj.jsx)(aA, {
          state: Rk.superRank.state,
          urgent: Rk.superRank.urgent,
          daysLeft: Rk.superRankDaysLeft,
          totalDays: Tk,
          recipientHasSuperRank: Rk.recipientHasSuperRank,
          wearer: Dk,
          live: zk,
          portrait: bk,
          half: pk,
          busy: ck,
          highlight: "superRank" === Uk,
          onOpen: () => {
            Ak("superRank")
          },
          onAct: () => {
            Ck("superRank")
          },
          onNeedRecipient: Ek
        });
      return (0, cj.jsxs)(cj.Fragment, {
        children: [(0, cj.jsx)(br.d, {
          className: "StoreSuperGems",
          gift: wk,
          highlightSku: Uk,
          leadingTile: Gk,
          afterLeadingTile: Lk
        }), Fk && !pk && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(WA.b, {
            title: Ik("store:rank")
          }), Fk]
        }), ak && (0, cj.jsxs)(cj.Fragment, {
          children: [(0, cj.jsx)(WA.b, {
            title: Ik("store:featured")
          }), (0, cj.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, cj.jsxs)("div", {
              className: Yr()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: pk
              }),
              style: {
                "--featuredCount": nk.length
              },
              children: [pk && Fk, (0, cj.jsx)(iA, {
                tiles: nk,
                busy: ck,
                highlightItem: Uk,
                onOpen: Ak,
                onAct: Ck,
                onNeedRecipient: Ek,
                livePack: jk,
                setLivePack: Yk
              })]
            })
          })]
        }), (0, cj.jsxs)(QC, {
          mountAtOnce: Qk,
          children: [lk.length > 0 && (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)(WA.b, {
              title: Ik("store:bundles")
            }), (0, cj.jsx)("div", {
              className: "StorePackGrid",
              children: lk.map((kk => (0, cj.jsx)(yA.e, {
                pack: kk.pack,
                state: kk.state,
                busy: ck,
                onOpen: () => {
                  Ak(kk.pack)
                },
                onAct: () => {
                  Ck(kk.pack)
                },
                onNeedRecipient: Ek
              }, kk.pack)))
            })]
          }), (0, cj.jsxs)(QC, {
            mountAtOnce: Qk,
            children: [Bk && (0, cj.jsx)(YC, {}), (0, cj.jsx)(WA.b, {
              title: Ik("store:characters")
            }), (0, cj.jsx)(iA, {
              tiles: Kk,
              busy: ck,
              highlightItem: Uk,
              onOpen: Ak,
              onAct: Ck,
              onNeedRecipient: Ek,
              livePack: jk,
              setLivePack: Yk
            }), qk.length > 0 && (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)(WA.b, {
                title: Ik("store:premiumItems")
              }), (0, cj.jsx)(iA, {
                tiles: qk,
                busy: ck,
                highlightItem: Uk,
                onOpen: Ak,
                onAct: Ck,
                onNeedRecipient: Ek,
                livePack: jk,
                setLivePack: Yk
              })]
            }), dk && (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)(WA.b, {
                title: Ik("giftCard:storeTileTitle")
              }), (0, cj.jsx)(rC, {})]
            })]
          })]
        })]
      })
    }
    var yC = jk(38570),
      UC = jk(4230);

    function AC(kk) {
      let {
        giftName: Rk,
        onChooseRecipient: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return Rk ? (0, cj.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: rk("store:giftFor", {
          name: Rk
        }),
        children: [RA.e, " ", rk("store:giftFor", {
          name: Rk
        })]
      }) : (0, cj.jsxs)("div", {
        ...(0, Rj.hb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: jk,
        children: [RA.e, " ", rk("store:chooseRecipient")]
      })
    }

    function CC(kk) {
      return (0, nj.e)(Date.now()) ? (0, cj.jsx)(GC, {
        ...kk
      }) : (0, cj.jsx)(EC, {
        ...kk
      })
    }

    function EC(kk) {
      let {
        state: Rk,
        wearer: jk,
        mode: rk,
        giftName: Yk,
        busy: Qk,
        highlight: wk,
        purchaseError: Tk,
        onBack: ck,
        onChooseRecipient: Uk,
        onAct: Ak
      } = kk;
      const {
        t: Ck
      } = (0, yk.D)(), Ek = kr("gift" !== rk);
      return (0, cj.jsx)(dA, {
        tierId: Sj.s.id,
        wearer: jk,
        onBack: ck,
        recipient: "gift" === rk && (0, cj.jsx)(AC, {
          giftName: Yk,
          onChooseRecipient: Uk
        }),
        cta: (0, cj.jsx)(yA.j, {
          state: Rk,
          item: "superRank",
          price: (0, qj.x)(Date.now()).price,
          busy: Qk,
          highlight: wk,
          onAct: Ak,
          onNeedRecipient: Uk
        }),
        afterCta: (0, cj.jsxs)(cj.Fragment, {
          children: [Ek && (0, cj.jsx)("span", {
            className: "StoreTileNote",
            children: Ek.text
          }), (null === Ek || void 0 === Ek ? void 0 : Ek.manageUrl) && (0, cj.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Ek.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: kk => {
              (0, UC.c)(kk, Ek.manageUrl)
            },
            children: Ck("payments:manageSubscription")
          }), Tk && (0, cj.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Ck(Tk)
          })]
        })
      })
    }

    function GC(kk) {
      let {
        state: Rk,
        daysLeft: jk,
        wearer: Yk,
        mode: Qk,
        giftName: wk,
        busy: Tk,
        highlight: ck,
        purchaseError: Uk,
        onBack: Ak,
        onChooseRecipient: Ck,
        onAct: Ek
      } = kk;
      const {
        t: Gk
      } = (0, yk.D)(), Lk = Date.now(), Dk = "gift" !== Qk, bk = Dk && "subscribed" === Rk, Bk = Dk && !bk && "pending" !== Rk && (0, mj.subscriptionsSold)(), [Ik, dk] = (0, rk.useState)(!0);
      return (0, cj.jsx)(dA, {
        tierId: Sj.g.id,
        wearer: Yk,
        onBack: Ak,
        recipient: !Dk && (0, cj.jsx)(AC, {
          giftName: wk,
          onChooseRecipient: Ck
        }),
        cta: (0, cj.jsxs)(cj.Fragment, {
          children: ["recharge" === Rk && jk > 0 && (0, cj.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: nA(Gk, jk)
          }), Bk && (0, cj.jsx)(jr.b, {
            onOfferedChange: dk,
            prefetch: !0
          }), Dk && (0, cj.jsx)(sj, {}), !bk && (0, UA.d)(Sj.g.id, Lk) && (0, cj.jsx)(yA.j, {
            state: Rk,
            item: "superRank",
            price: (0, qj.x)(Lk).price,
            busy: Tk,
            highlight: ck,
            quiet: Bk && Ik,
            onAct: Ek,
            onNeedRecipient: Ck
          })]
        }),
        afterCta: Uk && (0, cj.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Gk(Uk)
        })
      })
    }
    var LC = jk(4877);
    var DC = jk(4610);

    function bC(kk) {
      let {
        state: Rk,
        view: jk,
        claiming: Yk,
        onOpen: Qk
      } = kk;
      const {
        t: wk
      } = (0, yk.D)(), Tk = (0, rk.useRef)(null), ck = "ready" === jk.kind;
      return (0, FA.d)(Tk, ck), (0, cj.jsxs)(wr.b, {
        level: 3,
        ref: Tk,
        className: Yr()("DailyDropTile", {
          DailyDropTileReady: ck
        }),
        children: [ck && (0, cj.jsx)(YT.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, cj.jsx)("div", {
          className: "DailyDropTileTitle",
          children: wk("dailyDrop:name")
        }), (0, cj.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, cj.jsx)(DC.c, {
            className: "DailyDropTileBlock"
          }), (0, cj.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, cj.jsx)("span", {
              children: wk("dailyDrop:basicItems")
            }), " ", (0, cj.jsx)("span", {
              children: wk("dailyDrop:collected", {
                count: Rk.collected.length,
                total: Rk.total
              })
            })]
          })]
        }), "ready" === jk.kind && (0, cj.jsx)(Rj.j, {
          className: "DailyDropTileOpen",
          onClick: Qk,
          loading: Yk,
          children: wk("dailyDrop:open")
        }), "waiting" === jk.kind && (0, cj.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: wk("dailyDrop:nextIn", {
            count: jk.hours
          })
        })]
      })
    }
    var BC = jk(3284);
    const IC = Math.PI / 180;

    function dC(kk) {
      return kk / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function lC(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const rk = (kk / (2 * Math.PI / jk) % jk + jk) % jk;
      let Yk = null,
        Qk = 1 / 0;
      for (let wk = 0; wk < jk; wk++) {
        if (!Rk[wk]) continue;
        const kk = Math.abs(wk - rk),
          Tk = Math.min(kk, jk - kk);
        Tk < Qk && (Yk = wk, Qk = Tk)
      }
      return Yk
    }

    function SC(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const rk = lC(kk, Rk, jk);
      if (null === rk) return kk;
      const Yk = dC(rk, jk) - kk;
      return kk + Yk - 2 * Math.PI * Math.round(Yk / (2 * Math.PI))
    }
    const qC = 32;

    function nC(kk) {
      if (0 === kk.width || 0 === kk.height) return !0;
      const Rk = document.createElement("canvas");
      Rk.width = qC, Rk.height = qC;
      const jk = Rk.getContext("2d", {
        willReadFrequently: !0
      });
      if (!jk) return !0;
      jk.drawImage(kk, 0, 0, qC, qC);
      const {
        data: rk
      } = jk.getImageData(0, 0, qC, qC);
      for (let Yk = 3; Yk < rk.length; Yk += 4)
        if (rk[Yk] > 0) return !1;
      return !0
    }

    function KC(kk) {
      kk.width = 0, kk.height = 0
    }

    function aC() {
      return "hidden" === document.visibilityState
    }
    async function pC(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (aC() ? new Promise((kk => {
          const Rk = () => {
            aC() || (document.removeEventListener("visibilitychange", Rk), kk())
          };
          document.addEventListener("visibilitychange", Rk)
        })) : Promise.resolve());
        const jk = Math.min(Rk(), 1e3);
        if (jk <= 0) return null;
        const rk = await kk.captureFrame(jk);
        if (null !== rk || !aC()) return null !== rk && nC(rk) ? (KC(rk), null) : rk
      }
    }
    async function zC(kk, Rk) {
      const jk = performance.now();
      let rk = 0,
        Yk = aC() ? jk : null;
      const Qk = () => {
          aC() ? Yk ??= performance.now() : null !== Yk && (rk += performance.now() - Yk, Yk = null)
        },
        wk = () => {
          const kk = performance.now();
          return 3e3 - (kk - jk - rk - (null === Yk ? 0 : kk - Yk))
        };
      document.addEventListener("visibilitychange", Qk);
      try {
        let jk = await pC(kk);
        for (; null === jk && Rk() && wk() > 0;) jk = await pC(kk, wk);
        return jk
      } finally {
        document.removeEventListener("visibilitychange", Qk)
      }
    }

    function FC(kk) {
      let {
        cosmetics: Rk
      } = kk;
      return (0, cj.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, cj.jsx)(DU.d, {
          cosmetics: Rk
        })
      })
    }

    function HC(kk) {
      let {
        worn: Rk,
        lj: jk,
        Sj: Yk,
        prompting: Qk,
        className: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), ck = (0, rk.useRef)(null), [Uk, Ak] = (0, rk.useState)(null), [Ck, Ek] = (0, rk.useState)(!1), Gk = (0, rk.useMemo)((() => ({
        ...Rk,
        [jk]: Yk
      })), [Rk, jk, Yk]), Lk = (0, rk.useRef)([]), Dk = (0, rk.useRef)(null), bk = (0, rk.useRef)(0), Bk = (0, rk.useRef)(null), Ik = (0, rk.useRef)(!0), dk = (0, rk.useCallback)((() => {
        const kk = Dk.current,
          Rk = Lk.current,
          jk = lC(bk.current, Rk),
          rk = null === jk ? null : Rk[jk],
          Yk = null === kk || void 0 === kk ? void 0 : kk.getContext("2d");
        kk && rk && Yk && (kk.width === rk.width && kk.height === rk.height || (kk.width = rk.width, kk.height = rk.height), Yk.clearRect(0, 0, kk.width, kk.height), Yk.drawImage(rk, 0, 0))
      }), []);
      async function lk(kk, Rk) {
        const jk = performance.now(),
          rk = () => ck.current === kk;
        let Yk = 0;
        for (const Qk of function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Rk = [],
              jk = new Set;
            for (let rk = kk / 2; rk >= 1 && Number.isInteger(rk); rk /= 2)
              for (let Yk = 0; Yk < kk; Yk += rk) jk.has(Yk) || (jk.add(Yk), Rk.push(Yk));
            for (let rk = 0; rk < kk; rk++) jk.has(rk) || Rk.push(rk);
            return Rk
          }()) {
          if (!rk()) break;
          kk.turnCamera(dC(Qk));
          const jk = 0 === Qk ? await zC(Rk, rk) : await pC(Rk);
          if (!rk()) {
            null !== jk && KC(jk);
            break
          }
          if (null !== jk) Lk.current[Qk] = jk, Yk++, 0 === Qk && Ak("stills");
          else if (0 === Qk) break
        }
        Yk > 0 && console.info(`Lucky Skin Block's Before: ${Yk} stills in ${Math.round(performance.now()-jk)} ms`)
      }

      function Sk(kk) {
        var Rk, jk;
        (null === (Rk = Bk.current) || void 0 === Rk ? void 0 : Rk.pointerId) === kk.pointerId && (Bk.current = null, Ik.current || (bk.current = SC(bk.current, Lk.current), dk(), null === (jk = ck.current) || void 0 === jk || jk.turnCamera(bk.current)))
      }(0, rk.useEffect)((() => {
        "stills" === Uk && dk()
      }), [Uk, dk]), (0, rk.useEffect)((() => () => {
        for (const kk of Lk.current) kk && KC(kk);
        Lk.current = []
      }), []);
      const qk = Qk,
        nk = qk ? {
          onPointerDown: kk => {
            null === Bk.current && (kk.currentTarget.setPointerCapture(kk.pointerId), Bk.current = {
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startTurn: bk.current
            })
          },
          onPointerMove: kk => {
            const Rk = Bk.current;
            var jk;
            null !== Rk && Rk.pointerId === kk.pointerId && (bk.current = Rk.startTurn - (kk.clientX - Rk.startX) * IC, dk(), Ik.current || null === (jk = ck.current) || void 0 === jk || jk.turnCamera(bk.current))
          },
          onPointerUp: Sk,
          onPointerCancel: Sk
        } : {};
      return (0, cj.jsxs)("div", {
        className: Yr()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: qk
        }, wk),
        children: [(0, cj.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, cj.jsxs)(wr.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...nk,
            children: ["stills" === Uk && (0, cj.jsx)("canvas", {
              ref: Dk,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Uk && (0, cj.jsx)(FC, {
              cosmetics: Rk
            }), null === Uk && (0, cj.jsx)(Jw.g, {
              outfit: Rk
            })]
          }), (0, cj.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Tk("dailyDrop:before")
          })]
        }), (0, cj.jsx)(jj.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, cj.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, cj.jsxs)(wr.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, cj.jsx)("div", {
              className: Yr()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Ck
              }),
              children: (0, cj.jsx)(GU.d, {
                ref: ck,
                loadingCover: !1,
                onReady: () => {
                  var kk, jk;
                  null === (kk = ck.current) || void 0 === kk || kk.resetCamera(), null === (jk = ck.current) || void 0 === jk || jk.setAllCosmetics(Rk)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const kk = ck.current;
                      if (!kk) return;
                      const Rk = kk.getDevTools();
                      try {
                        Rk && await lk(kk, Rk)
                      } catch (Qk) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Qk)
                      } finally {
                        Ik.current = !1
                      }
                      if (ck.current !== kk) return;
                      Lk.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, DY.u)("daily_drop.before_head", "no_front_still"), Ak("head")), null === Bk.current && (bk.current = SC(bk.current, Lk.current)), kk.turnCamera(bk.current), dk(), kk.updateCosmetic(jk, Yk);
                      const rk = new Promise((kk => {
                        setTimeout(kk, 1e4)
                      }));
                      await Promise.race([kk.ensureReadyForCapture(jk), rk]).catch((kk => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", kk)
                      })), ck.current === kk && Ek(!0)
                    }()
                  }))
                }
              })
            }), !Ck && (0, cj.jsx)(Jw.g, {
              outfit: Gk
            }), (0, cj.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...nk
            })]
          }), (0, cj.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Tk("dailyDrop:after")
          })]
        })]
      })
    }
    const ZC = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      oC = {
        opening: 900,
        shrinking: 700
      };

    function tC(kk) {
      let {
        drop: Rk,
        onClose: jk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), {
        userContext: wk
      } = (0, Qk.d)(), {
        state: Tk,
        view: ck
      } = (0, DY.B)(), [Uk, Ak] = (0, rk.useState)("closed"), [Ck] = (0, rk.useState)((() => ({
        ...wk.getPlayerCosmetics()
      }))), [Lk] = (0, rk.useState)((() => (0, DY.j)(Rk, Ck))), [Dk, Bk] = (0, rk.useState)(!1), [Ik, dk] = (0, rk.useState)(!1), [lk] = (0, rk.useState)((() => null === Tk ? Promise.resolve(null) : dY(Tk))), [Sk, qk] = (0, rk.useState)(null), Kk = (0, tr.e)(), {
        gameState: ak
      } = (0, Ek.p)(["gameState"]);
      async function pk() {
        const kk = await lk;
        Kk.current && (null === kk ? (jk(), async function(kk) {
          let Rk = null;
          try {
            const jk = await IY();
            null === kk || kk.remindersOn || null !== nk.k.getItem(jk) || (Rk = jk)
          } catch (rk) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", rk)
          }
          if (null === Rk) return void await (0, bY.j)("dailyDrop");
          const jk = Rk;
          await (0, bY.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              nk.k.setItem(jk, !0), SY(null)
            }
          })
        }(Tk)) : ((0, bY.d)(), qk(kk), Ak("remind")))
      }

      function zk(kk) {
        null !== Sk && function(kk, Rk) {
          nk.k.setItem(kk.askedKey, !0), (0, EY.n)(), (0, DY.u)("daily_drop.remind", Rk ? "yes" : "no"), Rk && SY(kk.requester)
        }(Sk, kk), jk()
      }(0, rk.useEffect)((() => {
        (0, DY.u)("daily_drop.reveal_step", Uk)
      }), [Uk]), (0, rk.useEffect)((() => {
        const kk = oC[Uk];
        if (void 0 === kk) return;
        const Rk = setTimeout((() => {
          Ak(ZC[Uk])
        }), kk);
        return () => {
          clearTimeout(Rk)
        }
      }), [Uk]);
      const Fk = Yk(`dailyDrop:kind_${Lk.lj}`),
        Hk = Tk && Yk("dailyDrop:collected", {
          count: Tk.collected.length,
          total: Tk.total
        }),
        Zk = "revealed" === Uk || "shrinking" === Uk,
        tk = "equip" !== Uk && "remind" !== Uk;
      return (0, cj.jsx)(hw.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === Uk ? () => {
          zk(!1)
        } : jk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, cj.jsxs)(wr.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Yr()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Uk,
            DailyDropRevealShrinking: "shrinking" === Uk,
            DailyDropRevealFiguresShown: "shrinking" === Uk || "equip" === Uk || "remind" === Uk
          }),
          children: [(0, cj.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, cj.jsx)(HC, {
              className: "DailyDropRevealStageFigures",
              worn: Ck,
              lj: Lk.lj,
              Sj: Lk.Sj,
              prompting: !tk
            }), ("closed" === Uk || "opening" === Uk) && (0, cj.jsx)(DC.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === Uk
            }), Zk && (0, cj.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, cj.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,BC.l)(Lk.lj,Lk.Sj).previewTex}.png`,
                alt: Fk,
                draggable: !1
              })
            })]
          }), tk && (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, cj.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Zk ? Fk : Yk("dailyDrop:name")
              }), "closed" === Uk && (0, cj.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Yk("dailyDrop:tapToOpen")
              }), "revealed" === Uk && (0, cj.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Yk("dailyDrop:tapToContinue")
              })]
            }), (0, cj.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Yk("closed" === Uk ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Ak(ZC[Uk])
              }
            })]
          }), "equip" === Uk && (0, cj.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, cj.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Fk
            }), (0, cj.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Yk("dailyDrop:equipQuestion")
            }), (0, cj.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, cj.jsx)(Rj.d, {
                className: "DailyDropRevealButton",
                disabled: Dk,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, DY.u)("daily_drop.not_now", Rk), pk()
                },
                children: Yk("dailyDrop:notNow")
              }), (0, cj.jsx)(Rj.d, {
                className: "DailyDropRevealButton",
                loading: Dk,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, DY.u)("daily_drop.equip", Rk), Bk(!0), dk(!1);
                    try {
                      await (0, DY.i)(wk, Lk.lj, Lk.Sj)
                    } catch (kk) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", kk), Bk(!1), void dk(!0)
                    }
                    await pk()
                  }()
                },
                children: Yk("dailyDrop:equip")
              })]
            }), Ik && (0, cj.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Yk("dailyDrop:equipFailed")
            }), !(0, Ek.f)(ak) && (0, cj.jsxs)(Sr.e, {
              disabled: Dk,
              onClick: () => {
                var kk;
                (0, DY.u)("daily_drop.customise", Rk), kk = Lk.lj, oY.l.EA(sw, kk), Gk.g.openPage(bk.r.CUSTOMISATION), jk()
              },
              children: [Yk("dailyDrop:customise"), " ", (0, cj.jsx)(jj.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Hk && (0, cj.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Hk, "waiting" === (null === ck || void 0 === ck ? void 0 : ck.kind) && ` \xb7 ${Yk("dailyDrop:nextInInline",{count:ck.hours})}`]
            })]
          }), "remind" === Uk && (0, cj.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, cj.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Yk("dailyDrop:remindTitle")
            }), (0, cj.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Yk("dailyDrop:remindSubtitle")
            }), (0, cj.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, cj.jsx)(Rj.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  zk(!1)
                },
                children: Yk("dailyDrop:remindNo")
              }), (0, cj.jsx)(Rj.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  zk(!0)
                },
                children: Yk("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function XC() {
      return (0, xj.e)(oR.T, null !== LR.appBridge.appHello && null === (0, mj.appHelloStore)())
    }

    function xC() {
      const {
        t: kk
      } = (0, yk.D)();
      return XC() ? (0, cj.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: kk("dailyDrop:updateAppToBuy")
      }) : null
    }

    function JC(kk, Rk) {
      const {
        t: jk
      } = (0, yk.D)(), Yk = function(kk, Rk) {
        const {
          state: jk,
          view: Yk
        } = (0, DY.B)(), [Qk, wk] = (0, rk.useState)(!1), [Tk, ck] = (0, rk.useState)(!1), [yk, Uk] = (0, rk.useState)(null), Ak = (0, rk.useRef)(null), Ck = (0, rk.useRef)(!1), Ek = Rk && "ready" === (null === Yk || void 0 === Yk ? void 0 : Yk.kind);
        (0, rk.useEffect)((() => {
          kk ? Ek && !Ck.current && (Ck.current = !0, (0, DY.u)("daily_drop.shown", "tile")) : Ck.current = !1
        }), [kk, Ek]), (0, rk.useEffect)((() => {
          kk || (Ik(), ck(!1))
        }), [kk]);
        const Lk = kk && null === yk && !(0, DY.q)(Yk);
        (0, rk.useEffect)((() => {
          Lk && Gk.g.openPage(bk.r.CUSTOMISATION)
        }), [Lk]);
        const Dk = (0, rk.useRef)(!1),
          Bk = (0, rk.useRef)(kk);

        function Ik() {
          null !== Ak.current && (Ak.current = null, Uk(null))
        }
        return Bk.current = kk, {
          state: jk,
          view: Yk,
          claiming: Qk,
          claimFailed: Tk,
          reveal: yk,
          open: async function() {
            if (!Dk.current) {
              Dk.current = !0, wk(!0), ck(!1);
              try {
                const {
                  state: kk,
                  drop: Rk
                } = await (0, DY.e)();
                if (null === kk || null === Rk) return;
                if (!Bk.current) return;
                (0, DY.u)("daily_drop.open", Rk), Ak.current = {
                  state: kk,
                  drop: Rk
                }, Uk(Ak.current)
              } catch (kk) {
                console.error("Failed to claim the Lucky Skin Block", kk), Bk.current && ck(!0)
              } finally {
                Dk.current = !1, wk(!1)
              }
            }
          },
          closeReveal: Ik
        }
      }(kk, Rk);
      return {
        shown: (0, DY.q)(Yk.view) || null !== Yk.reveal,
        tile: Yk.state && Yk.view && (0, cj.jsx)(bC, {
          state: Yk.state,
          view: Yk.view,
          claiming: Yk.claiming,
          onOpen: Yk.open
        }),
        claimFailed: Yk.claimFailed && (0, cj.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: jk("dailyDrop:claimFailed")
        }),
        reveal: Yk.reveal && (0, cj.jsx)(tC, {
          drop: Yk.reveal.drop,
          onClose: Yk.closeReveal
        })
      }
    }

    function NC(kk) {
      let {
        show: Rk
      } = kk;
      const jk = JC(Rk, Rk);
      return (0, uj.J)(Rk && jk.shown, (0, uj.N)(), (kk => {
        (0, DY.u)("daily_drop.store_only_open", kk)
      })), Rk && jk.shown ? (0, cj.jsx)(kj.b, {
        className: "Store",
        children: (0, cj.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [jk.claimFailed, jk.tile && (0, cj.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [jk.tile, (0, cj.jsx)(xC, {})]
          }), jk.reveal]
        })
      }) : null
    }
    var vC = jk(2144),
      fC = jk(5410),
      iC = jk(6816),
      VC = jk(1642),
      sC = jk(38659);

    function uC(kk) {
      let {
        close: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), [Yk, Qk] = (0, rk.useState)(!1), wk = (Tk = window.location.origin, ck = jk("giftCard:heading"), {
        link: `${Tk}${vC.e}`,
        text: ck
      });
      var Tk, ck;
      return (0, cj.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, cj.jsx)(VC.c, {
          children: jk("giftCardExitPrompt:title")
        }), (0, cj.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: jk("giftCardExitPrompt:text")
        }), (0, cj.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, cj.jsxs)(Rj.j, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, kC.c)(), Rk()
            },
            children: [jk("giftCardExitPrompt:view"), " ", (0, cj.jsx)(jj.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, cj.jsx)(fC.d, {
            getLink: () => wk.link,
            shareText: wk.text,
            label: kk => kk ? (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)(jj.e, {
                name: "up-from-bracket"
              }), " ", jk("giftCardExitPrompt:share")]
            }) : (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)(jj.e, {
                name: "copy"
              }), " ", jk("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, cj.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, cj.jsx)(iC.c, {
            checked: Yk,
            onChange: kk => {
              var Rk;
              Rk = kk.target.checked, Qk(Rk), (0, RC.p)(Rk)
            }
          }), jk("giftCardExitPrompt:neverAgain")]
        }), (0, cj.jsx)(Rj.T, {
          className: "GiftCardExitPromptCancel",
          onClick: Rk,
          children: jk("general:cancel")
        })]
      })
    }

    function PC(kk) {
      const Rk = (0, OA.q)(),
        jk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => {
        const rk = (0, sC.e)();
        if (kk) return void(jk.current = (0, RC.d)());
        const Yk = jk.current;
        if (null === Yk) return;
        jk.current = null;
        const Qk = () => {
            var kk, Rk;
            return !rk && "pause" === (null !== (kk = null === (Rk = (0, Lk.z)(Ek.c.get("menuStack"))) || void 0 === Rk ? void 0 : Rk.kind) && void 0 !== kk ? kk : "pause")
          },
          wk = () => (0, Ek.f)(Ek.c.get("gameState")),
          Tk = (0, RC.t)(Date.now());
        (0, RC.c)({
          giftCardsInStore: Rk,
          menuClosed: Qk(),
          inGame: wk(),
          idleVisit: (0, RC.u)(Yk) && "giftCardRedeem" !== (0, uj.j)(),
          ...(0, RC.l)(),
          today: Tk
        }) && (0, sC.b)((() => {
          Qk() && !wk() && (0, RC.l)().lastShownDay !== Tk && ((0, RC.q)(Tk), zj.NotificationProvider.showCustomPopup({
            body: kk => (0, cj.jsx)(uC, {
              close: kk
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [kk])
    }
    var mC = jk(4619),
      hC = jk(5043),
      gC = jk(39227),
      eC = jk(39233);

    function WC(kk) {
      let {
        view: Rk,
        highlight: jk,
        scrollSignal: Yk,
        onScrolledIntoView: Qk
      } = kk;
      const {
        t: wk
      } = (0, yk.D)(), {
        purchaseUnderWay: Tk,
        notice: ck,
        needsLogin: Uk,
        buyPack: Ak
      } = (0, eC.f)("banner");
      (0, mC.S)(Rk.arm, "banner");
      const Ck = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => {
        var kk;
        Yk > 0 && (null === (kk = Ck.current) || void 0 === kk || kk.scrollIntoView({
          block: "nearest"
        }), Qk())
      }), [Yk]), (0, cj.jsxs)(wr.b, {
        level: 3,
        size: "medium",
        ref: Ck,
        className: "NewPlayerDealBanner",
        children: [(0, cj.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, cj.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: wk("newPlayerDeal:title")
          }), (0, cj.jsx)(gC.b, {
            endsAt: Rk.endsAt
          })]
        }), (0, cj.jsx)(gC.c, {
          view: Rk,
          needsLogin: Uk,
          busy: Tk,
          highlight: jk,
          onBuy: kk => {
            Ak(Rk, kk)
          }
        }), (0, cj.jsx)(hC.e, {
          notice: ck,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    jk(39231);
    var OC = jk(4622);

    function MC(kk) {
      let {
        wallet: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, cj.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, cj.jsx)("span", {
            children: rk("newPlayerDeal:giftable")
          }), (0, cj.jsx)(Br.g, {
            amount: (0, Fj.getGiftableBalance)(Rk)
          }), (0, cj.jsx)("span", {
            children: rk("newPlayerDeal:ungiftable")
          }), (0, cj.jsx)(Br.g, {
            amount: Rk.ungiftable
          })]
        }), (0, cj.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: rk("newPlayerDeal:ungiftableWhy")
        }), (0, cj.jsx)(Rj.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: jk,
          children: rk("general:ok")
        })]
      })
    }

    function kE(kk) {
      zj.NotificationProvider.showCustomPopup({
        body: Rk => (0, cj.jsx)(MC, {
          wallet: kk,
          close: Rk
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const RE = {
        kind: "board"
      },
      jE = {
        display: "none"
      };
    let rE = !1;
    (0, uj.D)(yC.prefetchStoreOffers);
    const YE = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        show: jk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), {
        userContext: wk
      } = (0, Qk.d)(), Tk = (0, mj.usePurchasesAllowed)(), ck = wk !== TR.NULL_USER_CONTEXT, Uk = (0, jA.i)(wk, jk), [Ak, Ck] = (0, mU.c)(), {
        pageTabs: Lk
      } = (0, rk.useContext)(MR.h), {
        page: Dk,
        urlMode: bk,
        goTo: Bk
      } = (0, rA.f)(), Ik = function(kk) {
        return "superRank" === kk.kind ? "superRank" : "pack" === kk.kind ? kk.pack : null
      }(Dk), {
        gameState: dk
      } = (0, Ek.p)(["gameState"]), lk = (0, Gk.k)(), Sk = "landingPage" === dk;
      ! function(kk, Rk) {
        const [jk] = (0, rk.useState)(YA.j), [Yk, Qk] = (0, rk.useState)(!1);
        jk && Rk && !Yk && Qk(!0), (0, QA.d)(jk && Yk && kk)
      }(jk && lk && Sk, "pack" === Dk.kind), (0, fj.i)(jk), PC(jk);
      const qk = (0, OA.q)();
      (0, rk.useEffect)((() => {
        lk && (0, yC.prefetchStoreOffers)(Sk)
      }), [lk, Sk]), (0, rk.useEffect)((() => {
        lk && !jk && Sk && (0, wA.x)()
      }), [lk, jk, Sk]);
      const [nk, Kk] = (0, rk.useState)(0), ak = (0, rk.useRef)(0), [pk, zk] = (0, rk.useState)(null), [Fk, Hk] = (0, rk.useState)(null), [Zk, tk] = (0, rk.useState)(null), [Xk, Jk] = (0, rk.useState)(null), [Nk, vk] = (0, rk.useState)(0), fk = (0, rk.useRef)(null), ik = (0, rk.useRef)(null), [Vk, sk] = (0, rk.useState)(!1), uk = (0, rk.useRef)(null), Pk = (0, rk.useRef)(null), mk = (0, rk.useRef)(null), hk = (0, rk.useRef)(!1), gk = (0, uj.N)(), ek = (0, rk.useRef)(0);

      function Wk() {
        Kk((kk => kk + 1))
      }(0, rk.useEffect)((() => {
        if (jk) {
          if (rE = !0, (0, uj.r)(), gk && gk.seq !== ek.current) {
            var kk;
            ek.current = gk.seq, "loginResume" !== gk.source && (0, uj.G)();
            const Rk = (0, uj.e)(gk);
            bk || Bk(Rk), Jk(null !== (kk = gk.highlight) && void 0 !== kk ? kk : null);
            const jk = "newPlayerDeal" === gk.source || "loginResume" === gk.source && void 0 !== gk.highlight && (0, mC.g)(wk).includes(gk.highlight);
            vk((kk => jk ? kk + 1 : 0)), Hk(null), "gift" === gk.mode && gk.giftRecipientName ? Uk.choose(gk.giftRecipientName, "prefilled") : Uk.clear(), "gift" !== gk.mode || gk.giftRecipientName || Wk()
          }
        } else vk(0)
      }), [jk, gk]), (0, uj.J)(jk, gk, (kk => {
        (0, xk.reportAnalyticsClick)({
          id: "store.open",
          value: kk
        })
      }));
      const Ok = (0, mC.P)(),
        Mk = null !== Xk && null === Ok && null === (0, mC.i)((0, mC.e)(wk)) && (0, mC.g)(wk).includes(Xk);
      (0, rk.useEffect)((() => {
        if (!Xk) return;
        const kk = setTimeout((() => {
          Jk(null)
        }), Mk ? 15e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Xk, Mk]), (0, rk.useLayoutEffect)((() => {
        if (!jk) return Pk.current = null, void(mk.current = null);
        var kk, Rk;
        if (Ik) return Pk.current = Ik, void(null === (kk = ik.current) || void 0 === kk || null === (Rk = kk.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Rk || Rk.focus());
        const rk = fk.current;
        if (rk && Pk.current) {
          const kk = mk.current;
          null !== kk && (rk.scrollTop = kk);
          const Rk = rk.querySelector(`[data-store-item="${Pk.current}"]`);
          if (Rk) {
            const jk = Rk.getBoundingClientRect(),
              Yk = rk.getBoundingClientRect();
            Rk.focus({
              preventScroll: null !== kk && jk.bottom > Yk.top && jk.top < Yk.bottom
            })
          }
          Pk.current = null
        }
      }), [Ik, jk]), (0, rk.useEffect)((() => {
        Hk(null)
      }), [Uk.query, Ik]), (0, rk.useEffect)((() => {
        if (!Zk) return;
        const kk = setTimeout((() => {
          tk(null)
        }), 8e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Zk]);
      const kR = wk.superRankInfo,
        RR = wk.getOwnedCosmeticPacks(),
        jR = (0, RA.p)(Uk.query),
        rR = (0, RA.f)({
          mode: jR,
          playerKnown: ck,
          superRankInfo: kR,
          soldTierId: (0, qj.x)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: RR,
          packs: hU.t,
          recipient: Uk.recipient
        }),
        YR = wk.isLoggedIn();
      (0, rk.useEffect)((() => {
        if (!YR || !jk) return;
        const kk = (0, mC.g)(wk),
          Rk = (0, uj.G)((Rk => !0 !== Rk.newPlayerDeal && !kk.includes(Rk.item))),
          rk = Rk && (0, RA.n)(Rk, hU.t);
        Rk && rk && ((0, xk.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Rk.item
        }), (0, uj.u)(rk))
      }), [YR, jk]);
      const QR = jk && "gift" === jR,
        wR = (0, rk.useRef)(QR);
      wR.current = QR;
      const cR = "none" !== Uk.recipient.status,
        yR = (0, rk.useRef)(!1);
      (0, rk.useEffect)((() => {
        QR ? cR && !yR.current && (yR.current = !0, async function(kk) {
          var Rk;
          if ("gift" === (null === (Rk = (0, OC.l)()) || void 0 === Rk ? void 0 : Rk.show)) return void kE(OC.b);
          const jk = await (0, Fj.getPremiumCurrencyWallet)();
          null !== jk && jk.ungiftable > 0 && kk() && kE(jk)
        }((() => wR.current))) : yR.current = !1
      }), [QR, cR]);
      const UR = (0, RA.q)({
        superRankDaysLeft: rR.superRankDaysLeft,
        openedThisSession: rE || jk,
        seenNewItems: (0, uj.n)()
      });
      (0, rk.useEffect)((() => {
        (0, uj.E)(UR)
      }), [UR]);
      const AR = "self" === jR,
        CR = JC(jk, jk && AR && "board" === Dk.kind);
      if (!jk || !Tk) return Vk && sk(!1), null;
      const ER = Ck > Ak,
        GR = ER && Ak <= 700,
        LR = !GR && Ck <= 420,
        DR = "gift" === jR ? (0, RA.m)(Uk.recipient) : null,
        bR = null !== pk,
        BR = "gift" === jR ? {
          name: DR,
          cosmetics: Uk.recipientCosmetics,
          gift: !0
        } : {
          name: ck && wk.getPlayerName() || null,
          cosmetics: wk.getPlayerCosmetics(),
          gift: !1
        };

      function IR(kk, Rk) {
        (0, xk.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Rk?"gift":"self"}:${kk}`
        }), Rk && (Uk.recordGift(Rk.name, kk), dR(Rk))
      }

      function dR(kk) {
        (0, jA.g)({
          name: kk.name,
          cosmetics: kk.cosmetics
        }), Bk(RE), tk((Rk => {
          var jk;
          return {
            name: kk.name,
            seq: (null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.seq) && void 0 !== jk ? jk : 0) + 1
          }
        }))
      }
      async function lR(kk) {
        var Rk, jk;
        if (hk.current) return;
        Hk(null), Jk(null);
        const rk = "gift" === jR ? {
          name: (0, RA.m)(Uk.recipient),
          cosmetics: Uk.recipientCosmetics
        } : null;
        if (rk && !rk.name) return void Wk();
        const Yk = "superRank" === kk ? (0, qj.x)(Date.now()).id : (0, gU.e)(kk),
          Qk = (0, uj.j)();
        hk.current = !0;
        const wk = await (0, MU.j)(Yk, null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.name) && void 0 !== Rk ? Rk : null, Gj.e, Qk);
        if (hk.current = !1, !wk) return;
        zk(kk);
        const Tk = await Fj.premiumCurrencyWalletStore.purchase(Yk, null !== (jk = null === rk || void 0 === rk ? void 0 : rk.name) && void 0 !== jk ? jk : null, wk, Qk);
        if (zk(null), Tk) return Tk === eU.g.rankTierNotSold && (0, fj.e)(Yk), void Hk(Tk);
        IR(kk, rk), rk ? (0, kA.h)(wk) : (0, LC.d)(Yk)
      }
      const SR = Yr()("Store", {
        StoreGift: "gift" === jR,
        StorePortrait: GR,
        StoreCompact: LR
      });
      let qR = null;
      if ("pack" === Dk.kind) {
        const kk = Dk.pack,
          Rk = rR.packs.find((Rk => Rk.pack === kk)),
          jk = "error" === Uk.recipient.status ? Uk.recipient.error : null,
          rk = null !== Fk && void 0 !== Fk ? Fk : jk;
        qR = (0, cj.jsx)(kj.b, {
          ref: ik,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, cj.jsx)(OU.e, {
            pack: kk,
            onBack: () => {
              Bk(RE)
            },
            onPurchased: () => {
              IR(kk, null)
            },
            giftCta: Rk && (0, cj.jsx)(yA.j, {
              state: "gift" === jR ? Rk.state : "needsRecipient",
              item: kk,
              price: (nR = kk, "superRank" === nR ? (0, qj.x)(Date.now()).price : (0, gU.i)(nR)),
              busy: bR,
              onAct: () => {
                lR(kk)
              },
              onNeedRecipient: () => {
                uk.current ? uk.current.focus() : (Bk(RE), Wk())
              },
              highlight: Xk === kk
            }),
            giftNote: rk && Yk(rk),
            recipientInput: (0, cj.jsx)(cA.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Yk("socialBar:enterPlayerName"),
              giftRecipient: Uk,
              inputRef: uk,
              text: Uk.query
            }),
            onBuyForYourself: Uk.clear,
            ownedPacks: RR,
            startAsGift: "gift" === jR,
            highlightCta: Xk === kk
          }, kk)
        })
      }
      var nR;
      "superRank" === Dk.kind && null !== rR.superRank && (qR = (0, cj.jsx)(kj.b, {
        ref: ik,
        className: Yr()(SR, "StoreDetailView"),
        clearFoot: !0,
        children: (0, cj.jsx)(CC, {
          state: rR.superRank.state,
          daysLeft: rR.superRankDaysLeft,
          wearer: BR,
          mode: jR,
          giftName: DR,
          busy: bR,
          highlight: "superRank" === Xk,
          purchaseError: Fk,
          onBack: () => {
            Bk(RE)
          },
          onChooseRecipient: () => {
            Bk(RE), Wk()
          },
          onAct: () => {
            lR("superRank")
          }
        })
      }));
      const KR = null === qR;
      if (KR && !Vk && sk(!0), !KR && !Vk) return qR;
      const aR = (0, cj.jsx)(TA.b, {
        selfName: ck ? wk.getPlayerName() : "",
        giftRecipient: Uk,
        suggestionsVersion: null !== (Rk = null === Zk || void 0 === Zk ? void 0 : Zk.seq) && void 0 !== Rk ? Rk : 0,
        pulseSignal: KR ? nk : 0,
        focusedSignalRef: ak,
        disabled: bR || !ck,
        self: qk ? "menu" : "radio",
        onAskForName: Wk
      });
      return (0, cj.jsxs)(cj.Fragment, {
        children: [qR, (0, cj.jsx)(kj.b, {
          className: SR,
          style: KR ? void 0 : jE,
          children: (0, cj.jsxs)("div", {
            ref: fk,
            className: "StoreScroller",
            onScroll: kk => {
              KR && (mk.current = kk.currentTarget.scrollTop)
            },
            children: [(ER || Lk) && aR, !ER && !Lk && KR && (0, cj.jsx)(MR.g, {
              children: (0, cj.jsx)("div", {
                className: Yr()("StoreBarControls", {
                  StoreCompact: LR
                }),
                children: aR
              })
            }), Zk && (0, cj.jsxs)(wr.b, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                tk(null)
              },
              children: [(0, cj.jsx)(WU.b, {
                showSignal: Zk.seq
              }), RA.e, " ", Yk("store:giftSent", {
                name: Zk.name
              })]
            }, Zk.seq), !Zk && Fk && (0, cj.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: Yk(Fk)
            }), AR && CR.claimFailed, (0, cj.jsx)(wC, {
              layout: rR,
              hidden: !KR,
              mountAtOnce: null !== Pk.current,
              bundleGift: "gift" === jR ? {
                recipientName: DR,
                lookingUp: "pending" === Uk.recipient.status,
                busy: bR,
                onNeedRecipient: Wk,
                onSent: kk => {
                  (0, xk.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), dR({
                    name: kk,
                    cosmetics: Uk.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, RA.u)(kR),
              busy: bR,
              highlightItem: Xk,
              onOpen: function(kk) {
                (0, xk.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: kk
                }), Bk((0, uj.f)(kk))
              },
              onAct: lR,
              onNeedRecipient: Wk,
              dailyDropTile: AR && CR.tile,
              rankWearer: BR,
              portrait: GR,
              memberCoresShown: "self" === jR && Sk,
              dealBanner: "self" === jR && null !== Ok && (0, cj.jsx)(WC, {
                view: Ok,
                highlight: Xk,
                scrollSignal: Nk,
                onScrolledIntoView: () => {
                  vk(0)
                }
              })
            }), CR.reveal]
          })
        })]
      })
    }));
    var QE = jk(12515),
      wE = jk(5668),
      TE = (jk(38610), jk(3112)),
      cE = jk(1842),
      yE = jk(38617),
      UE = jk(5491),
      AE = jk(5367),
      CE = jk(5515),
      EE = jk(5503),
      GE = jk(5571),
      LE = jk(5524),
      DE = jk(5394),
      bE = jk(4251),
      BE = jk(3068),
      IE = jk(3149),
      dE = jk(2672),
      lE = jk(5477),
      SE = jk(5473),
      qE = jk(3205),
      nE = jk(1278),
      KE = jk(5580);

    function aE(kk) {
      let {
        friends: Rk,
        loading: jk,
        followsLeader: rk,
        showHiddenLocationWarning: Yk
      } = kk;
      const {
        t: wk
      } = (0, yk.D)(), {
        userContext: Tk
      } = (0, Qk.d)();
      return (0, cj.jsxs)(KE.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, cj.jsx)(EE.f, {
          label: (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)(jj.e, {
              name: dE.c
            }), " ", wk("socialBar:friends")]
          }),
          meta: (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)(EE.d, {
              count: Rk.length
            }), Rk.length >= (0, aj.c)(Tk.getPlayerRanks()) && (0, cj.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: wk("socialBar:limitReached")
            })]
          })
        }), Yk && (0, cj.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, cj.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, cj.jsx)(jj.e, {
              name: "info-circle"
            })
          }), (0, cj.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: wk("socialBar:locationIsHidden")
          })]
        }), jk && (0, cj.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, cj.jsx)(rj.c, {})
        }), !jk && 0 === Rk.length && (0, cj.jsx)(GE.e, {
          icon: "user-plus",
          children: wk("socialBar:noFriends")
        }), !jk && Rk.length > 0 && (0, cj.jsx)("div", {
          className: "PlayerRows",
          children: (0, cj.jsx)(gT.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [Rk],
            children: Rk.map(((kk, jk) => (0, cj.jsx)(AE.d, {
              playerSocialPreview: kk,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: kk => {
                ej.d.removeFriendFromState(kk)
              },
              zIndex: Rk.length - jk,
              children: (0, cj.jsx)(AE.c, {
                friend: kk,
                followsLeader: rk,
                analyticsSurface: "social_menu"
              })
            }, `${kk.name}_${kk.isError}`)))
          })
        })]
      })
    }
    var pE = jk(5469);

    function zE(kk) {
      let {
        show: Rk
      } = kk;
      return Rk ? (0, cj.jsx)(FE, {}) : null
    }

    function FE() {
      const {
        t: kk
      } = (0, yk.D)(), {
        followsLeader: Rk,
        partyInformation: jk
      } = (0, TE.h)(), {
        loading: Yk,
        friends: Qk,
        requests: wk,
        invites: Tk,
        sameNetwork: ck
      } = (0, ej.k)(), {
        hideSocialLocationFrom: Uk
      } = (0, Ek.p)(["hideSocialLocationFrom"]), Ak = nE.l && (0, aj.o)(Uk), [Ck, Gk] = (0, rk.useState)(qE.k);
      (0, rk.useEffect)((() => {
        (0, qE.b)()
      }), []);
      const Lk = wk.map((kk => kk.name)),
        {
          state: Dk,
          recentRequesters: bk
        } = (0, DE.l)(),
        Bk = new Map([...("loaded" === Dk.status ? Dk.recentPlayers : []).map((kk => [kk.preview.name, kk])), ...bk.map((kk => [kk.name, kk]))]);
      return (0, cj.jsx)(kj.b, {
        children: (0, cj.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, cj.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, cj.jsx)(yE.b, {
              children: !(0, pE.b)() && (0, cj.jsx)(UE.c, {
                title: kk("socialBar:inviteFriendsToParty"),
                players: (0, UE.f)(Qk, jk),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })
            }), (0, cj.jsxs)(KE.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, cj.jsx)(EE.f, {
                label: (0, cj.jsxs)(cj.Fragment, {
                  children: [(0, cj.jsx)(jj.e, {
                    name: "user-plus"
                  }), " ", kk("socialBar:addFriend")]
                })
              }), (0, cj.jsx)(SE.d, {
                analyticsValue: "social_menu"
              }), (0, cj.jsx)(lE.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Tk.length > 0 && (0, cj.jsxs)(KE.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, cj.jsx)(EE.f, {
                label: (0, cj.jsxs)(cj.Fragment, {
                  children: [(0, cj.jsx)(jj.e, {
                    name: "bell"
                  }), " ", kk("socialBar:invites")]
                }),
                meta: (0, cj.jsx)(EE.d, {
                  count: Tk.length
                })
              }), Tk.map((Rk => (0, cj.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, cj.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, cj.jsx)(bE.e, {
                    invite: Rk
                  })
                }), (0, cj.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, cj.jsx)(bE.i, {
                    invite: Rk
                  })
                }), (0, cj.jsx)(Rj.j, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, BE.e)(Rk)
                  },
                  analyticsClick: (0, BE.g)(Rk, !0, "social_menu"),
                  children: "playRequest" === Rk.destination.kind ? kk("general:accept") : kk("general:join")
                }), (0, cj.jsx)(cE.c, {
                  tooltipInner: (0, cj.jsx)(cj.Fragment, {
                    children: kk("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, cj.jsx)(Rj.e, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Ck || void 0 === Ck ? void 0 : Ck.kind) && Ck.inviteId === Rk.id,
                    onClick: () => {
                      ej.d.declineInvite(Rk.id)
                    },
                    analyticsClick: (0, BE.g)(Rk, !1, "social_menu"),
                    children: (0, cj.jsx)(jj.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, Rk.id)))]
            }), (0, cj.jsxs)(KE.c, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, cj.jsx)(EE.f, {
                label: (0, cj.jsxs)(cj.Fragment, {
                  children: [(0, cj.jsx)(jj.e, {
                    name: dE.f
                  }), " ", kk("socialBar:requests")]
                }),
                meta: (0, cj.jsxs)(cj.Fragment, {
                  children: [(0, cj.jsx)(EE.d, {
                    count: wk.length
                  }), wk.length === aj.t && (0, cj.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: kk("socialBar:limitReached")
                  })]
                })
              }), Yk && (0, cj.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, cj.jsx)(rj.c, {})
              }), !Yk && 0 === wk.length && (0, cj.jsx)(GE.e, {
                icon: "user-check",
                children: kk("socialBar:noFriendRequests")
              }), !Yk && wk.length > 0 && (0, cj.jsx)("div", {
                className: "PlayerRows",
                children: (0, cj.jsx)(gT.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [wk],
                  children: wk.map(((Rk, jk) => {
                    const rk = Bk.get(Rk.name);
                    return (0, cj.jsxs)(AE.d, {
                      playerSocialPreview: Rk,
                      zIndex: wk.length - jk,
                      padDefaultFocus: (0, qE.j)(Ck, Rk.name, jk),
                      status: rk && (0, cj.jsx)(LE.c, {
                        gameNameWithVariation: rk.gameNameWithVariation,
                        isPrivateLobby: rk.isPrivateLobby
                      }),
                      children: [(0, cj.jsx)(cE.c, {
                        tooltipInner: (0, cj.jsx)(cj.Fragment, {
                          children: kk("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, cj.jsx)(Rj.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Gk((0, qE.f)(Lk, jk)), (0, IE.h)(Rk.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, cj.jsx)(jj.e, {
                            name: "check"
                          })
                        })
                      }), (0, cj.jsx)(cE.c, {
                        tooltipInner: (0, cj.jsx)(cj.Fragment, {
                          children: kk("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, cj.jsx)(Rj.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Gk((0, qE.f)(Lk, jk)), (0, IE.h)(Rk.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, cj.jsx)(jj.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Rk.name}_${Rk.isError}`)
                  }))
                })
              })]
            }), (0, cj.jsx)(LE.f, {}), (nE.l || (0, YY.i)()) && !Yk && ck.length > 0 && (0, cj.jsxs)(KE.c, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, cj.jsx)(EE.f, {
                label: (0, cj.jsxs)(cj.Fragment, {
                  children: [(0, cj.jsx)(jj.e, {
                    name: "wifi"
                  }), " ", kk("socialBar:sameNetwork")]
                }),
                meta: (0, cj.jsx)(EE.d, {
                  count: ck.length
                })
              }), (0, cj.jsx)(CE.d, {
                players: ck,
                friends: Qk,
                followsLeader: Rk
              })]
            })]
          }), (0, cj.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, cj.jsx)(aE, {
              friends: Qk,
              loading: Yk,
              followsLeader: Rk,
              showHiddenLocationWarning: Ak
            })
          })]
        })
      })
    }
    var HE = jk(5128),
      ZE = jk(3212),
      oE = jk(5307),
      tE = jk(2097);
    let XE = null,
      xE = 0;
    var JE = jk(39237),
      NE = jk(1220),
      vE = jk(5110);

    function fE(kk) {
      let {
        count: Rk,
        claiming: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return 0 === Rk ? null : (0, cj.jsx)(Rj.j, {
        className: "SeasonPassClaimAllButton",
        loading: jk,
        onClick: () => {
          iw.e.claimAll().catch((kk => {
            console.error("Failed to claim all season pass rewards", kk)
          }))
        },
        children: rk("seasonPass:claimAll", {
          count: Rk
        })
      })
    }

    function iE(kk) {
      let {
        view: Rk,
        claiming: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)(), {
        userContext: Yk
      } = (0, Qk.d)(), {
        config: wk,
        state: Tk,
        tier: ck,
        xpIntoTier: Uk,
        xpForNextTier: Ak,
        placeholder: Ck
      } = Rk, Ek = Date.now(), Gk = (0, oE.n)(Rk, Ek), Lk = ck >= wk.tierCount, Dk = !Ck && Gk && !Lk && Ak > 0, bk = Ak > 0 && !Lk ? Math.min(100, Uk / Ak * 100) : 100, Bk = (0, oE.i)(Rk, Ek);
      return (0, cj.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, cj.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, cj.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, cj.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: rk("seasonPass:titleSeason", {
                season: (0, cU.I)(rk, Tk.seasonId)
              })
            }), (0, cj.jsx)(cE.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, cj.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, cj.jsx)("li", {
                  children: rk("seasonPass:infoEarnXp", {
                    xp: JE.e
                  })
                }), (0, cj.jsx)("li", {
                  children: rk("seasonPass:infoTiers", {
                    xp: wk.xpPerTier,
                    tiers: wk.tierCount
                  })
                }), (0, cj.jsx)("li", {
                  children: rk("seasonPass:infoTracks")
                }), (0, cj.jsx)("li", {
                  children: rk("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, cj.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, cj.jsx)(jj.e, {
              name: "hourglass"
            }), " ", Gk ? rk("seasonPass:endsIn", {
              time: (0, vE.b)((Rk.endsAtMs - Ek) / 6e4)
            }) : (0, cU.e)(Rk.claimEndsAtMs, rk, Ek)]
          })]
        }), (0, cj.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, cj.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, cj.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: rk("seasonPass:tier"),
              "aria-label": Ck ? void 0 : `${rk("seasonPass:tier")} ${ck}`,
              children: !Ck && ck
            }), (0, cj.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Ck ? void 0 : Math.round(bk),
              "aria-busy": Ck,
              children: [(0, cj.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${bk}%`
                }
              }), (0, cj.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!Ck && Lk && rk("seasonPass:passComplete"), Dk && rk("seasonPass:xpProgress", {
                  xp: Uk,
                  xpForNextTier: Ak
                })]
              })]
            }), Dk && (0, cj.jsxs)(cj.Fragment, {
              children: [(0, cj.jsx)(jj.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, cj.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: ck + 1
              })]
            })]
          }), (0, cj.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Gk && !Lk && Bk && (0, cj.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, cj.jsx)(jj.e, {
                name: "angles-up"
              }), " ", rk("seasonPass:xpBoostActive", {
                multiplier: Bk.multiplier,
                time: (0, vE.b)(Math.ceil((Bk.endsAtMs - Ek) / 6e4))
              })]
            }), Gk && !Lk && !Bk && (0, cj.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: rk("seasonPass:playToEarn")
            }), Yk.type === NE.d.ANONYMOUS && (0, cj.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: rk("seasonPass:logInToKeep")
            })]
          })]
        }), (0, cj.jsx)(fE, {
          count: Rk.claimable.length,
          claiming: jk
        })]
      })
    }
    var VE = jk(5147),
      sE = jk(5041),
      uE = jk(39244),
      PE = jk(39255),
      mE = jk(39253);

    function hE(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: Yk
      } = (0, yk.D)(), {
        config: Qk,
        state: wk
      } = Rk, Tk = Qk.tierCount, ck = (0, oE.n)(Rk) ? (0, HE.g)(Qk, wk.xp, Tk) : null, [Uk, Ak] = (0, rk.useState)(null), Ck = (0, rk.useRef)(!0);
      if ((0, rk.useEffect)((() => (Ck.current = !0, () => {
          Ck.current = !1
        })), []), null === ck && null === Uk) return null;
      return (0, cj.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, cj.jsx)(cE.c, {
          tooltipInner: (0, cj.jsx)("div", {
            className: "CircleInfoTooltip",
            children: jk(wk.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, cj.jsx)(Rj.j, {
            loading: null !== Uk,
            onClick: () => {
              null !== ck && null === Uk && (async kk => {
                const Rk = (0, HE.d)(Qk, {
                  tier: Tk,
                  track: wk.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, mE.c)(jk, Yk.code, Rk, Tk, kk)) return;
                Ak(kk);
                const rk = await (0, mE.f)(Tk, kk);
                Ck.current && Ak(null), null !== rk && BY.e.showMessage({
                  translationKey: rk
                })
              })(ck)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Tk}:${ck}`
            },
            children: (0, cj.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [jk("seasonPass:unlockAll"), (0, cj.jsx)("span", {
                children: "\xb7"
              }), (0, cj.jsx)(Br.g, {
                amount: null !== ck && void 0 !== ck ? ck : Uk
              })]
            })
          })
        })
      })
    }
    var gE = jk(39257),
      eE = jk(38915),
      WE = jk(7168),
      OE = jk(961);
    const ME = {
      display: "none"
    };

    function kG(kk) {
      const [Rk, jk] = (0, rk.useState)({
        show: kk,
        key: 0,
        hiddenKeys: []
      });
      Rk.show !== kk && jk(kk ? {
        ...Rk,
        show: kk
      } : {
        show: kk,
        key: Rk.key + 1,
        hiddenKeys: [...Rk.hiddenKeys, Rk.key]
      });
      const Yk = Rk.hiddenKeys.length > 0;
      return (0, rk.useEffect)((() => {
        if (Yk) return (0, OE.d)((() => {
          jk((kk => ({
            ...kk,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [Yk]), kk ? {
        keys: [...Rk.hiddenKeys, Rk.key],
        shownKey: Rk.key
      } : {
        keys: Rk.hiddenKeys,
        shownKey: null
      }
    }
    const RG = {
        left: 1,
        right: 1
      },
      jG = {
        left: 0,
        right: 0
      };

    function rG(kk) {
      var Rk, jk;
      let {
        view: Yk,
        claimingKeys: wk,
        hyperWaitingCount: Tk,
        onClaim: ck,
        hidden: Uk = !1
      } = kk;
      const {
        t: Ak
      } = (0, yk.D)(), Ck = (0, rk.useRef)(null), Ek = (0, rk.useRef)(null);
      (0, FA.d)(Ek);
      const {
        config: Gk,
        tier: Lk,
        xpIntoTier: Dk,
        xpForNextTier: bk,
        state: Bk
      } = Yk, Ik = (0, Qk.d)().userContext.getOwnedCosmeticPacks(), dk = (0, oE.n)(Yk), lk = (0, PE.j)(Bk.hasHyperRank, dk), Sk = (0, rk.useRef)(!1);
      (0, rk.useLayoutEffect)((() => {
        Yk.placeholder || (Sk.current = !1)
      }), [Yk.placeholder]);
      const qk = null !== (Rk = null === (jk = Yk.claimable[0]) || void 0 === jk ? void 0 : jk.tier) && void 0 !== Rk ? Rk : Math.min(Lk + 1, Gk.tierCount),
        {
          drawn: nk,
          allDrawn: Kk,
          show: ak,
          showAll: pk
        } = (0, WE.h)(Gk.tierCount, YG, Uk),
        zk = (0, rk.useRef)(null);
      (0, rk.useLayoutEffect)((() => {
        const kk = Ck.current;
        if (!Sk.current) {
          var Rk;
          const jk = kk.querySelector(`[data-tier="${qk}"]`).getBoundingClientRect(),
            rk = kk.getBoundingClientRect(),
            Yk = !0 === (null === (Rk = (0, YY.n)()) || void 0 === Rk ? void 0 : Rk.blockPassTargetClearOfFinal) ? getComputedStyle(kk) : null,
            Qk = null === Yk ? 0 : parseFloat(Yk.scrollPaddingRight),
            wk = null === Yk ? 0 : parseFloat(Yk.scrollPaddingBottom);
          kk.scrollLeft += jk.left - rk.left - .3 * (kk.clientWidth - Qk), kk.scrollTop += jk.top - rk.top - .3 * (kk.clientHeight - wk), zk.current = {
            left: kk.scrollLeft,
            top: kk.scrollTop
          }
        }
        Kk || ak((0, WE.b)(kk, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [qk, Yk.placeholder]), (0, rk.useLayoutEffect)((() => {
        if (Kk) return;
        const kk = Ck.current;
        return (0, WE.f)(kk, (() => {
          ak((0, WE.b)(kk, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Kk, ak]), (0, eE.e)(Ck, {
        onWheel: () => {
          Sk.current = !0
        }
      });
      const Fk = bk > 0 ? Dk / bk : 1;
      return (0, cj.jsxs)("div", {
        className: Yr()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Bk.hasHyperRank
        }),
        style: Uk ? ME : void 0,
        children: [(0, cj.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, cj.jsxs)("div", {
            className: Yr()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Bk.hasHyperRank || lk
            }),
            ref: Ek,
            children: [(0, cj.jsx)(sE.d, {
              track: "hyper",
              name: Ak("seasonPass:hyperTrack"),
              locked: !Bk.hasHyperRank
            }), (0, cj.jsx)(PE.d, {
              waitingCount: Tk,
              hasHyperRank: Bk.hasHyperRank,
              accruing: dk
            })]
          }), (0, cj.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, cj.jsx)(sE.d, {
              track: "free",
              name: Ak("seasonPass:freeTrack")
            })
          })]
        }), (0, cj.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Ck,
          onPointerDown: () => {
            Sk.current = !0
          },
          onScroll: kk => {
            const Rk = zk.current,
              {
                scrollLeft: jk,
                scrollTop: rk
              } = kk.currentTarget;
            Kk || (null === Rk || void 0 === Rk ? void 0 : Rk.left) === jk && Rk.top === rk || pk()
          },
          children: (0, cj.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Gk.tiers.map((kk => {
              const Rk = kk.tier,
                jk = function(kk, Rk, jk) {
                  if (kk <= Rk) return "reached";
                  return jk && kk === Rk + 1 ? "earning" : "locked"
                }(Rk, Lk, dk),
                rk = "earning" === jk,
                Qk = Rk === Gk.tierCount,
                Tk = function(kk, Rk, jk, rk, Yk) {
                  const Qk = Math.max(0, Math.min(1, Yk));
                  if (kk < Rk) return RG;
                  const wk = rk && Rk < jk;
                  return kk === Rk ? wk ? {
                    left: 1,
                    right: Math.min(1, 2 * Qk)
                  } : RG : wk && kk === Rk + 1 ? {
                    left: 0 === Rk ? Qk : Math.max(0, 2 * Qk - 1),
                    right: 0
                  } : jG
                }(Rk, Lk, Gk.tierCount, dk, Fk);
              return (0, cj.jsx)(QG, {
                tierRewards: kk,
                final: Qk,
                drawTiles: Qk || Rk >= nk.from && Rk <= nk.to,
                nodeState: jk,
                roadFillLeft: Tk.left,
                roadFillRight: Tk.right,
                progress: rk ? Fk : 0,
                freeState: Yk.tileState({
                  tier: Rk,
                  track: "free"
                }),
                hyperState: Yk.tileState({
                  tier: Rk,
                  track: "hyper"
                }),
                freeClaiming: wk.has((0, oE.r)({
                  tier: Rk,
                  track: "free"
                })),
                hyperClaiming: wk.has((0, oE.r)({
                  tier: Rk,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, cU.k)(Gk, {
                  tier: Rk,
                  track: "free"
                }, Ik),
                hyperOwnedSuperGems: (0, cU.k)(Gk, {
                  tier: Rk,
                  track: "hyper"
                }, Ik),
                hasHyperRank: Bk.hasHyperRank,
                onClaim: ck
              }, Rk)
            })), !Yk.placeholder && (0, cj.jsx)(hE, {
              view: Yk
            })]
          })
        })]
      })
    }
    const YG = 2;
    const QG = (0, rk.memo)((function(kk) {
      let {
        tierRewards: Rk,
        final: jk,
        drawTiles: rk,
        nodeState: Yk,
        roadFillLeft: Qk,
        roadFillRight: wk,
        progress: Tk,
        freeState: ck,
        hyperState: yk,
        freeClaiming: Uk,
        hyperClaiming: Ak,
        freeOwnedSuperGems: Ck,
        hyperOwnedSuperGems: Ek,
        hasHyperRank: Gk,
        onClaim: Lk
      } = kk;
      const {
        tier: Dk
      } = Rk;
      return (0, cj.jsxs)("div", {
        className: Yr()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: jk
        }),
        "data-tier": Dk,
        children: [(0, cj.jsx)(cG, {
          tier: Dk,
          track: "hyper",
          reward: rk ? Rk.hyper : null,
          tileState: yk,
          claiming: Ak,
          ownedSuperGems: Ek,
          hyperMark: TG(Gk, yk),
          final: jk,
          onClaim: Lk
        }), (0, cj.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, cj.jsx)(wG, {
            side: "left",
            fill: Qk
          }), (0, cj.jsx)(wG, {
            side: "right",
            fill: wk
          }), (0, cj.jsx)(gE.b, {
            tier: Dk,
            state: Yk,
            progress: Tk
          })]
        }), (0, cj.jsx)(cG, {
          tier: Dk,
          track: "free",
          reward: rk ? Rk.free : null,
          tileState: ck,
          claiming: Uk,
          ownedSuperGems: Ck,
          hyperMark: null,
          final: jk,
          onClaim: Lk
        })]
      })
    }));

    function wG(kk) {
      let {
        side: Rk,
        fill: jk
      } = kk;
      return (0, cj.jsx)("span", {
        className: Yr()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === Rk,
          SeasonPassTrackRoadRight: "right" === Rk,
          SeasonPassTrackRoadFilled: jk >= 1
        }),
        children: jk > 0 && jk < 1 && (0, cj.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": jk
          }
        })
      })
    }

    function TG(kk, Rk) {
      return kk ? null : "claimed" === Rk ? "bolt" : "padlock"
    }

    function cG(kk) {
      let {
        tier: Rk,
        track: jk,
        reward: rk,
        tileState: Yk,
        claiming: Qk,
        ownedSuperGems: wk,
        hyperMark: Tk,
        final: ck,
        onClaim: Uk
      } = kk;
      const {
        t: Ak
      } = (0, yk.D)();
      return rk ? (0, cj.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${jk}`,
        children: (0, cj.jsx)(VE.d, {
          reward: rk,
          tileState: Yk,
          track: jk,
          size: "large",
          onClaim: () => {
            Uk({
              tier: Rk,
              track: jk
            })
          },
          claiming: Qk,
          hyperMark: Tk,
          ownedSuperGems: wk,
          onPreview: () => {
            (0, uE.l)(rk, {
              tier: Rk,
              track: jk
            })
          },
          children: ck && (0, cj.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Ak("seasonPass:finalReward")
          })
        })
      }) : (0, cj.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${jk}`
      })
    }
    var yG = jk(5320),
      UG = (jk(39262), jk(7136)),
      AG = jk(5e3);

    function CG(kk, Rk) {
      return null === kk ? {
        name: Rk("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : EG(kk)
    }

    function EG(kk) {
      var Rk;
      return {
        name: null !== (Rk = hU.c[kk].displayName) && void 0 !== Rk ? Rk : kk,
        previewUrl: (0, AG.c)(kk)
      }
    }

    function GG(kk) {
      let {
        className: Rk,
        onBeforeOpen: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, mj.usePurchasesAllowed)() ? (0, cj.jsxs)(Rj.j, {
        className: Rk,
        onClick: () => {
          null === jk || void 0 === jk || jk(), (0, uj.u)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, cj.jsx)(jj.e, {
          name: "gift"
        }), " ", rk("store:sendGift")]
      }) : null
    }

    function LG(kk, Rk, jk) {
      let rk = null;
      return null !== jk && (rk = jk.unlocked[Rk] ? 0 : kk.superGems - jk.superGems), {
        pack: kk.pack,
        earnedBy: (0, cj.jsx)(Br.g, {
          amount: kk.superGems
        }),
        toGo: rk
      }
    }

    function DG(kk, Rk) {
      (0, uE.i)((0, cj.jsx)(bG, {
        prize: kk,
        accruing: Rk
      }))
    }

    function bG(kk) {
      let {
        prize: {
          pack: Rk,
          earnedBy: jk,
          toGo: Yk,
          topPlaces: Qk
        },
        accruing: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), ck = CG(Rk, Tk), Uk = (0, rk.useMemo)((() => null === Rk ? null : (0, cU.m)(Rk)), [Rk]), Ak = function(kk, Rk, jk) {
        if (null === Rk) return null;
        if (0 === Rk) return kk("seasonPass:giftingUnlocked");
        return jk ? kk("seasonPass:giftingPreviewLocked", {
          superGems: Rk.toLocaleString()
        }) : kk("seasonPass:seasonOver")
      }(Tk, Yk, wk);
      return (0, cj.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, cj.jsx)(VC.c, {
          children: ck.name
        }), (0, cj.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, cj.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: jk
          }), (0, cj.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, cj.jsx)(jj.e, {
              name: "gift"
            }), Tk("seasonPass:giftingTab")]
          })]
        }), (0, cj.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Uk && (0, cj.jsx)(uE.d, {
            outfit: Uk
          }), null === Uk && (0, cj.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, cj.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== ck.previewUrl && (0, cj.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: ck.previewUrl,
                alt: "",
                draggable: !1
              }), null === ck.previewUrl && (0, cj.jsx)(jj.e, {
                name: "crown"
              })]
            })
          })]
        }), null === Rk && (0, cj.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Tk("seasonPass:giftingUltraCharacterText")
        }), null !== Rk && void 0 !== Qk && (0, cj.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, cj.jsx)(tA.d, {
            tier: hU.c[Rk].tier
          }), Tk("seasonPass:giftingTopPrizeText", {
            places: Qk
          })]
        }), null !== Ak && (0, cj.jsxs)("div", {
          className: Yr()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Yk
          }),
          children: [(0, cj.jsx)(jj.e, {
            name: 0 === Yk ? "check" : "lock"
          }), Ak]
        }), 0 !== Yk && wk && (0, cj.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, cj.jsx)(GG, {
            onBeforeOpen: uE.g
          })
        })]
      })
    }
    var BG = jk(5299);

    function IG(kk) {
      let {
        config: Rk,
        own: jk,
        accruing: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), Qk = (0, mj.usePurchasesAllowed)(), wk = (0, BG.e)(rk && Qk);
      return (0, cj.jsxs)(wr.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, cj.jsxs)("div", {
          children: [(0, cj.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, cj.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Yk("seasonPass:giftingExplainerTitle")
            }), (0, cj.jsx)(cE.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, cj.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, cj.jsx)("li", {
                  children: Yk("seasonPass:giftingUltraCharacterText")
                }), (0, cj.jsx)("li", {
                  children: Yk("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, cj.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Yk("seasonPass:giftingExplainerText")
          })]
        }), (0, cj.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Rk.tiers.map(((kk, Rk) => (0, cj.jsx)(dG, {
            prize: LG(kk, Rk, jk),
            accruing: rk
          }, kk.pack))), (0, cj.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Rk.topPacks.map(((kk, Rk) => {
            let {
              pack: Qk,
              places: wk
            } = kk;
            return (0, cj.jsx)(dG, {
              prize: {
                pack: Qk,
                earnedBy: Yk("seasonPass:giftingTopPlaces", {
                  places: wk
                }),
                toGo: null !== jk && void 0 !== jk && jk.topPacksOwned[Rk] ? 0 : null,
                topPlaces: wk
              },
              accruing: rk
            }, Qk)
          })), (0, cj.jsx)(dG, {
            prize: {
              pack: null,
              earnedBy: Yk("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: rk
          })]
        }), rk && (0, cj.jsx)(GG, {
          className: "SeasonGiftingExplainerCta"
        }), wk && (0, cj.jsx)(BG.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function dG(kk) {
      let {
        prize: Rk,
        accruing: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)(), Yk = CG(Rk.pack, rk);
      return (0, cj.jsxs)("button", {
        type: "button",
        className: Yr()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Rk.pack
        }),
        onClick: () => {
          DG(Rk, jk)
        },
        children: [(0, cj.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Yk.previewUrl && (0, cj.jsx)("img", {
            src: Yk.previewUrl,
            alt: "",
            draggable: !1
          }), null === Yk.previewUrl && (0, cj.jsx)(jj.e, {
            name: "crown"
          })]
        }), (0, cj.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Yk.name
        }), (0, cj.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Rk.earnedBy
        })]
      })
    }
    jk(39268);
    var lG = jk(7141),
      SG = jk(5125),
      qG = jk(4940);

    function nG(kk) {
      var Rk, jk;
      let {
        leaderboard: rk,
        config: Yk,
        accruing: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), ck = (0, UG.g)(rk), Uk = (0, AG.c)((0, lG.f)(Yk).pack), {
        userContext: Ak
      } = (0, Qk.d)(), Ck = (0, lG.g)(Yk.tiers, rk.own.superGems, Ak.playerHasRank("developer"), !0 === rk.totalsForAll) ? rk.own.superGems : null, Ek = Yk.tiers.length, Gk = void 0 !== rk.around && rk.around.length > 0 ? rk.around : null, Lk = null !== Gk && Gk[0].rank > (null !== (Rk = null === (jk = rk.entries.at(-1)) || void 0 === jk ? void 0 : jk.rank) && void 0 !== Rk ? Rk : 0) + 1;
      return (0, cj.jsxs)(wr.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, cj.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Tk("seasonPass:giftingLeaderboard")
        }), 0 === rk.entries.length && (0, cj.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Tk("seasonPass:giftingEmpty")
        }), rk.entries.length > 0 && (0, cj.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: rk.entries.map((kk => (0, cj.jsx)(KG, {
            entry: kk,
            totalsForAll: !0 === rk.totalsForAll,
            config: Yk,
            accruing: wk,
            topPackUrl: Uk,
            lastTier: Ek
          }, kk.player.name)))
        }), null !== Gk && (0, cj.jsxs)("div", {
          className: Yr()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === rk.totalsForAll
          }),
          children: [Lk && (0, cj.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, cj.jsx)(jj.e, {
              name: "ellipsis"
            })
          }), (0, cj.jsx)("ol", {
            className: Yr()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Lk
            }),
            role: "list",
            children: Gk.map((kk => (0, cj.jsx)(KG, {
              entry: kk,
              totalsForAll: !0 === rk.totalsForAll,
              config: Yk,
              accruing: wk,
              topPackUrl: Uk,
              lastTier: Ek
            }, kk.player.name)))
          })]
        }), null === Gk && null !== ck && (0, cj.jsxs)("div", {
          className: Yr()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === rk.totalsForAll
          }),
          children: ["number" === typeof ck && (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ck.toLocaleString()
            }), (0, cj.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Tk("seasonPass:giftingYou")
            })]
          }), "unnumbered" === ck && (0, cj.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Tk("seasonPass:giftingYou")
          }), "unranked" === ck && (0, cj.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Tk("seasonPass:giftingNotRanked", {
              places: SG.f.toLocaleString()
            })
          }), (0, cj.jsx)(zG, {
            superGems: Ck,
            lastTier: Ek
          })]
        })]
      })
    }

    function KG(kk) {
      let {
        entry: Rk,
        totalsForAll: jk,
        config: rk,
        accruing: Yk,
        topPackUrl: Qk,
        lastTier: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)();
      return (0, cj.jsxs)("li", {
        className: Yr()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: Rk.isOwn,
          SeasonGiftingRowTop: null !== Rk.topPlace
        }),
        children: [(0, cj.jsx)("span", {
          className: "SeasonGiftingRank",
          children: Rk.rank.toLocaleString()
        }), (0, cj.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, cj.jsx)(qG.e, {
            playerSocialPreview: {
              ...Rk.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), jk && (0, cj.jsx)(pG, {
          topPlace: Rk.topPlace,
          config: rk,
          accruing: Yk
        }), !jk && (0, cj.jsxs)(cj.Fragment, {
          children: [1 === Rk.topPlace && (0, cj.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Tk("seasonPass:giftingWinsCharacter"),
            "aria-label": Tk("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, cj.jsx)(jj.e, {
              name: "crown"
            })
          }), null !== Rk.topPlace && null !== Qk && (0, cj.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Qk,
            alt: Tk("seasonPass:giftingWinsCape"),
            title: Tk("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, cj.jsx)(zG, {
          superGems: Rk.superGems,
          lastTier: wk
        })]
      })
    }
    const aG = {
      seasonGifting1GiftBot: "robot"
    };

    function pG(kk) {
      let {
        topPlace: Rk,
        config: jk,
        accruing: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), wk = (0, Qk.d)().userContext.getOwnedCosmeticPacks();
      if (null === Rk) return null;
      const Tk = [];
      1 === Rk && Tk.push({
        key: "ultra",
        name: Yk("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Yk("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const ck = [...jk.topPacks].sort(((kk, Rk) => kk.places - Rk.places));
      for (const {
          pack: Qk,
          places: yk
        }
        of ck)
        if (Rk <= yk) {
          var Uk;
          const kk = EG(Qk);
          Tk.push({
            key: Qk,
            name: kk.name,
            previewUrl: kk.previewUrl,
            icon: null !== (Uk = aG[Qk]) && void 0 !== Uk ? Uk : null,
            prize: {
              pack: Qk,
              earnedBy: Yk("seasonPass:giftingTopPlaces", {
                places: yk
              }),
              toGo: wk.includes(Qk) ? 0 : null,
              topPlaces: yk
            }
          })
        } return (0, cj.jsx)(cj.Fragment, {
        children: Tk.map((kk => {
          let {
            key: Rk,
            name: jk,
            previewUrl: Yk,
            icon: Qk,
            prize: wk
          } = kk;
          return (0, cj.jsxs)("button", {
            type: "button",
            className: Yr()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Qk
            }),
            title: jk,
            "aria-label": jk,
            onClick: () => {
              DG(wk, rk)
            },
            children: [null !== Qk && (0, cj.jsx)(jj.e, {
              name: Qk
            }), null === Qk && null !== Yk && (0, cj.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Yk,
              alt: "",
              draggable: !1
            })]
          }, Rk)
        }))
      })
    }

    function zG(kk) {
      let {
        superGems: Rk,
        lastTier: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return null === Rk ? (0, cj.jsx)(cE.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: rk("seasonPass:giftingTotalsHidden", {
          tier: jk
        })
      }) : (0, cj.jsx)(Br.g, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Rk
      })
    }

    function FG(kk) {
      var Rk, jk;
      let {
        config: Yk,
        own: Qk,
        accruing: wk
      } = kk;
      const {
        t: Tk
      } = (0, yk.D)(), ck = null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.superGems) && void 0 !== Rk ? Rk : 0, Uk = null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.unlocked) && void 0 !== jk ? jk : [], Ak = Yk.tiers[Yk.tiers.length - 1], Ck = null !== Qk && Uk.every(Boolean), Ek = Math.min((0, lG.d)(Yk.tiers, ck), Yk.tiers.length - 1);
      return (0, cj.jsxs)(wr.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, cj.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, cj.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Tk("seasonPass:giftingYourGifts")
          }), Ck && wk && (0, cj.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Tk("seasonPass:giftingAllUnlocked")
          }), !wk && (0, cj.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Tk("seasonPass:seasonOver")
          })]
        }), null !== Qk && (0, cj.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Tk("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Ak.superGems,
          "aria-valuenow": Math.min(ck, Ak.superGems),
          "aria-valuetext": Tk("seasonPass:giftingTotalA11y", {
            superGems: ck.toLocaleString()
          })
        }), (0, cj.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Yk.tiers.map(((kk, Rk) => {
            const jk = EG(kk.pack),
              yk = (0, UG.d)(Yk.tiers, Rk, ck);
            return (0, cj.jsxs)(rk.Fragment, {
              children: [(0, cj.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, cj.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * yk + "%"
                  }
                }), null !== Qk && Rk === Ek && (0, cj.jsx)(wr.b, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": yk
                  },
                  children: (0, cj.jsx)(Br.g, {
                    amount: ck
                  })
                })]
              }), (0, cj.jsxs)("button", {
                type: "button",
                className: Yr()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Uk[Rk]
                }),
                onClick: () => {
                  DG(LG(kk, Rk, Qk), wk)
                },
                children: [(0, cj.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, cj.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Tk("seasonPass:previewTier", {
                      tier: Rk + 1
                    })
                  }), null !== jk.previewUrl && (0, cj.jsx)("img", {
                    src: jk.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Uk[Rk] && (0, cj.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Tk("seasonPass:giftingUnlocked"),
                    children: (0, cj.jsx)(jj.e, {
                      name: "check"
                    })
                  })]
                }), (0, cj.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: jk.name
                }), (0, cj.jsx)(Br.g, {
                  className: "SeasonGiftingRoadAmount",
                  amount: kk.superGems
                })]
              })]
            }, kk.pack)
          }))
        })]
      })
    }

    function HG(kk) {
      let {
        message: Rk,
        onRetry: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, cj.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, cj.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Rk
        }), (0, cj.jsx)(Rj.d, {
          className: "SeasonPassScreenRetry",
          onClick: jk,
          children: rk("seasonPass:retry")
        })]
      })
    }
    var ZG = jk(7145);

    function oG(kk) {
      let {
        seasonId: Rk,
        config: jk,
        accruing: rk
      } = kk;
      const {
        t: Yk
      } = (0, yk.D)(), {
        state: wk,
        retry: Tk
      } = (0, ZG.e)(Rk, !0), ck = (0, Qk.d)().userContext.getOwnedCosmeticPacks(), Uk = "loaded" === wk.status ? {
        superGems: wk.leaderboard.own.superGems,
        unlocked: (0, UG.h)(jk.tiers, wk.leaderboard.own.superGems, ck),
        topPacksOwned: jk.topPacks.map((kk => {
          let {
            pack: Rk
          } = kk;
          return ck.includes(Rk)
        }))
      } : null;
      return (0, cj.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, cj.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === wk.status && (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)(FG, {
              config: jk,
              own: null,
              accruing: rk
            }), (0, cj.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, cj.jsx)(rj.c, {})
            })]
          }), "error" === wk.status && (0, cj.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, cj.jsx)(HG, {
              message: Yk("seasonPass:errorLoadGifting"),
              onRetry: Tk
            })
          }), "loaded" === wk.status && null !== Uk && (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)(FG, {
              config: jk,
              own: Uk,
              accruing: rk
            }), (0, cj.jsx)(nG, {
              leaderboard: wk.leaderboard,
              config: jk,
              accruing: rk
            })]
          })]
        }), (0, cj.jsx)(IG, {
          config: jk,
          own: Uk,
          accruing: rk
        })]
      })
    }
    var tG = jk(10195);

    function XG(kk) {
      let {
        show: Rk
      } = kk;
      const {
        keys: jk,
        shownKey: rk
      } = kG(Rk);
      return (0, cj.jsx)(cj.Fragment, {
        children: jk.map((kk => (0, cj.jsx)(xG, {
          show: kk === rk
        }, kk)))
      })
    }

    function xG(kk) {
      let {
        show: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), Yk = (0, iw.i)();
      (0, rk.useEffect)((() => Rk ? uE.g : void 0), [Rk]);
      const [wk, Tk] = (0, ZE.i)(Rk, (kk => {
        (0, xk.reportAnalyticsClick)({
          id: "season_pass.open",
          value: kk
        })
      })), {
        userContext: ck
      } = (0, Qk.d)(), Uk = "loaded" === Yk.status ? Yk.view : "noSeason" === Yk.status ? null : function(kk) {
        var Rk;
        let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const rk = (0, JA.s)(jk),
          Yk = (0, tE.i)(rk);
        if (null === Yk) return null;
        if ((null === (Rk = XE) || void 0 === Rk ? void 0 : Rk.config) !== Yk || XE.state.hasHyperRank !== kk || xE !== (0, JA.g)()) {
          xE = (0, JA.g)();
          const Rk = {
            seasonId: Yk.seasonId,
            seasonNumber: Yk.seasonNumber,
            xp: 0,
            endsInMs: Yk.endsAtMs - rk,
            claimEndsInMs: Yk.endsAtMs + Yk.claimGraceMs - rk,
            hasHyperRank: kk,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          XE = {
            ...(0, oE.f)(Yk, Rk, jk),
            claimable: [],
            placeholder: !0
          }
        }
        return XE
      }(ck.getPlayerRanks().includes("hyper"));
      return (0, cj.jsxs)(kj.b, {
        className: "SeasonPassScreen",
        style: Rk ? void 0 : ME,
        bleed: !0,
        children: [null === Uk && "loading" === Yk.status && (0, cj.jsx)(rj.c, {}), null === Uk && "error" === Yk.status && (0, cj.jsx)(JG, {}), "noSeason" === Yk.status && (0, cj.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, cj.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, cU.g)(jk)
          })
        }), null !== Uk && (0, cj.jsx)(vG, {
          show: Rk,
          view: Uk,
          claimingKeys: "loaded" === Yk.status ? Yk.claimingKeys : NG,
          loadFailed: "error" === Yk.status,
          tab: wk,
          onTabChange: Tk
        })]
      })
    }

    function JG() {
      const {
        t: kk
      } = (0, yk.D)();
      return (0, cj.jsx)(HG, {
        message: kk("seasonPass:errorLoad"),
        onRetry: () => {
          iw.e.retry()
        }
      })
    }
    const NG = new Set;

    function vG(kk) {
      let {
        show: Rk,
        view: jk,
        claimingKeys: Yk,
        loadFailed: Qk,
        tab: wk,
        onTabChange: Tk
      } = kk;
      const {
        t: ck
      } = (0, yk.D)(), Uk = jk.config.gifting, Ak = null !== Uk && "gifting" === wk, Ck = jk.config.tiers.filter((kk => "needsHyper" === jk.tileState({
        tier: kk.tier,
        track: "hyper"
      }))).length, Ek = Yk.size > 0, Gk = (0, yG.y)(), Lk = (0, rk.useRef)({
        view: jk,
        itemsEnabled: Gk
      });
      Lk.current = {
        view: jk,
        itemsEnabled: Gk
      };
      const Dk = (0, rk.useCallback)((kk => {
          const {
            view: Rk,
            itemsEnabled: jk
          } = Lk.current, rk = (0, HE.d)(Rk.config, kk);
          null !== rk && (0, oE.o)(rk, Rk, jk) ? (0, uE.l)(rk, kk) : function(kk) {
            iw.e.claim(kk).catch((kk => {
              console.error("Failed to claim season pass reward", kk)
            }))
          }(kk)
        }), []),
        {
          body: bk,
          pageTabs: Bk
        } = (0, rk.useContext)(MR.h);
      (0, tG.f)(bk, Rk && null !== Uk && Bk, (kk => {
        Tk(1 === kk ? "gifting" : "pass")
      }));
      const {
        keys: Ik,
        shownKey: dk
      } = kG(!Ak && !Qk);
      return (0, cj.jsxs)("div", {
        className: Yr()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Ak,
          SeasonPassScreenPlaceholder: jk.placeholder
        }),
        children: [(0, cj.jsx)(iE, {
          view: jk,
          claiming: Ek
        }), Rk && null !== Uk && !Bk && (0, cj.jsx)(jU.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: ck("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: ck("seasonPass:giftingTab")
          }],
          value: wk,
          ariaLabel: ck("seasonPass:title"),
          onChange: Tk,
          swipeable: !0
        }), Ak && (0, cj.jsx)(oG, {
          seasonId: jk.state.seasonId,
          config: Uk,
          accruing: (0, oE.n)(jk)
        }, jk.state.seasonId), !Ak && Qk && (0, cj.jsx)(JG, {}), Ik.map((kk => {
          const Qk = !Rk || kk !== dk;
          return (0, cj.jsxs)(rk.Fragment, {
            children: [(0, cj.jsx)(rG, {
              view: jk,
              claimingKeys: Yk,
              hyperWaitingCount: Ck,
              onClaim: Dk,
              hidden: Qk
            }), (0, cj.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Qk ? ME : void 0,
              children: [(0, cj.jsx)(fE, {
                count: jk.claimable.length,
                claiming: Ek
              }), (0, cj.jsx)(PE.d, {
                waitingCount: Ck,
                hasHyperRank: jk.state.hasHyperRank,
                accruing: (0, oE.n)(jk)
              })]
            })]
          }, kk)
        }))]
      })
    }
    var fG = jk(4648);

    function iG() {
      return (0, cj.jsx)(fG.d, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var VG = jk(1612);

    function sG(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return jk => (0, cj.jsxs)(cj.Fragment, {
        children: [(0, cj.jsx)("span", {
          className: jk,
          children: kk
        }), Rk]
      })
    }

    function uG(kk) {
      return (0, Lk.l)((0, Lk.t)(kk))
    }

    function PG() {
      const {
        t: kk
      } = (0, yk.D)(), {
        gameState: Rk
      } = (0, Ek.p)(["gameState"]), jk = (0, iw.l)(), rk = xU(), Yk = !!(0, Tk.i)("canCustomiseChar"), Qk = fU(), wk = "inGame" === Rk, Uk = kk => () => {
        Gk.g.openPage(kk)
      }, Ak = [{
        key: uG(bk.r.SETTINGS),
        page: bk.r.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: kk("general:settings"),
        name: sG(kk("general:settings")),
        open: Uk(bk.r.SETTINGS),
        Shown: null
      }];
      if (wk && !Yk || Ak.push({
          key: uG(bk.r.CUSTOMISATION),
          page: bk.r.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: kk("general:customize"),
          name: sG(kk("general:customize")),
          open: Uk(bk.r.CUSTOMISATION),
          Shown: null
        }), ck.featureFlags.useSocialFeatures && Ak.push({
          key: uG(bk.r.SOCIAL),
          page: bk.r.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: kk("socialBar:social"),
          name: sG(kk("socialBar:social"), (0, cj.jsx)(tU.b, {})),
          open: () => {
            (0, xk.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), Gk.g.openPage(bk.r.SOCIAL)
          },
          Shown: null
        }), jk) {
        const Rk = null !== jk.gifting;
        Ak.push({
          key: uG(bk.r.SEASON_PASS),
          page: bk.r.SEASON_PASS,
          seasonPassTab: Rk ? "pass" : null,
          icon: "ticket-perforated",
          title: kk("seasonPass:title"),
          name: sG(kk("seasonPass:title")),
          open: () => {
            (0, ZE.e)("menuTab")
          },
          Shown: null
        }), Rk && Ak.push({
          key: `${uG(bk.r.SEASON_PASS)}_gifting`,
          page: bk.r.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: kk("seasonPass:giftingTab"),
          name: sG(kk("seasonPass:giftingTab")),
          open: () => {
            (0, ZE.e)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (AU) {
        const {
          Label: kk,
          Shown: Rk
        } = AU;
        Ak.push({
          key: uG(bk.C),
          page: bk.C,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: Rk => (0, cj.jsx)(kk, {
            nameClassName: Rk
          }),
          open: Uk(bk.C),
          Shown: Rk
        })
      }
      return rk.shown && Ak.push({
        key: uG(bk.r.COSMETIC_SHOP),
        page: bk.r.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: kk("store:title"),
        name: sG(kk("store:title"), (0, cj.jsx)(JU, {
          badge: rk.badge
        })),
        open: Uk(bk.r.COSMETIC_SHOP),
        Shown: null
      }), Qk && Ak.push({
        key: uG(bk.r.LOBBY_LEADERBOARD),
        page: bk.r.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: NU.n.icon,
        title: kk("general:lobby"),
        name: sG(kk("general:lobby")),
        open: NU.n.open,
        Shown: null
      }), Ak
    }

    function mG(kk) {
      let {
        entry: Rk,
        children: jk
      } = kk;
      const {
        Shown: rk
      } = Rk;
      return null === rk ? (0, cj.jsx)(cj.Fragment, {
        children: jk
      }) : (0, cj.jsx)(rk, {
        children: jk
      })
    }

    function hG(kk, Rk, jk) {
      return kk.page === Rk && (null === kk.seasonPassTab || kk.seasonPassTab === jk)
    }
    var gG = jk(1445);
    const eG = ["full", "named", "compact", "icons"];

    function WG(kk) {
      var Rk;
      let {
        entry: jk,
        open: rk,
        joined: Yk,
        inGame: Qk
      } = kk;
      const wk = {
          ...Qk ? {
            role: "button"
          } : (0, Rj.hb)({
            focusOnClick: !1
          }),
          ...VG.e
        },
        Tk = (0, Cy.h)((kk => {
          (0, Rj.bb)(kk.currentTarget), rk || jk.open()
        }), "pointerup");
      return (0, cj.jsxs)("div", {
        ...wk,
        ...(0, xk.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: jk.key
        }, rk),
        onPointerDown: kk => {
          wk.onPointerDown(kk), Tk.onPointerDown(kk)
        },
        onPointerUp: kk => {
          wk.onPointerUp(kk), Tk.onPointerUp(kk)
        },
        onClick: Tk.onClick,
        title: null !== (Rk = jk.title) && void 0 !== Rk ? Rk : void 0,
        "aria-current": rk ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": rk ? "true" : void 0,
        className: Yr()("MenuPageTab", {
          MenuPageTabOpen: rk,
          MenuPageTabJoined: Yk
        }),
        children: [(0, cj.jsx)(jj.e, {
          name: jk.icon,
          fixedWidth: !0
        }), jk.name("MenuPageTabName")]
      })
    }

    function OG(kk) {
      let {
        page: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        gameState: Yk
      } = (0, Ek.p)(["gameState"]), Qk = PG(), wk = (0, ZE.j)(), [Tk, ck] = (0, rk.useState)(null), [Uk, Ak] = (0, rk.useState)(null);
      ! function(kk, Rk) {
        (0, rk.useLayoutEffect)((() => {
          if (!kk || !Rk) return;
          const jk = kk.parentElement,
            rk = () => Rk.offsetWidth <= kk.clientWidth + 1,
            Yk = new ResizeObserver((() => {
              var kk;
              if ((0, gG.q)(window.innerWidth, window.innerHeight)) return void(jk.dataset.pageTabs = "dropdown");
              let Rk = eG.indexOf(null !== (kk = jk.dataset.pageTabs) && void 0 !== kk ? kk : "");
              if (-1 === Rk && (Rk = void 0 === jk.dataset.pageTabs ? 0 : eG.length - 1, jk.dataset.pageTabs = eG[Rk]), rk()) {
                for (; Rk > 0; Rk--)
                  if (jk.dataset.pageTabs = eG[Rk - 1], !rk()) return void(jk.dataset.pageTabs = eG[Rk])
              } else {
                for (Rk++; Rk < eG.length; Rk++)
                  if (jk.dataset.pageTabs = eG[Rk], rk()) return;
                jk.dataset.pageTabs = "dropdown"
              }
            }));
          Yk.observe(jk), Yk.observe(kk), Yk.observe(Rk);
          for (const Rk of jk.children)
            if (Rk !== kk) {
              Yk.observe(Rk);
              for (const kk of Rk.children) Yk.observe(kk)
            } return () => {
            Yk.disconnect(), delete jk.dataset.pageTabs
          }
        }), [kk, Rk])
      }(Tk, Uk);
      const Ck = "inGame" === Yk;
      return (0, cj.jsx)("div", {
        ref: ck,
        className: "MenuPageTabs",
        children: (0, cj.jsx)("div", {
          ref: Ak,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": jk("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: Qk.map(((kk, jk) => (0, cj.jsx)(mG, {
            entry: kk,
            children: (0, cj.jsx)(WG, {
              entry: kk,
              open: hG(kk, Rk, wk),
              joined: jk > 0 && Qk[jk - 1].page === kk.page,
              inGame: Ck
            })
          }, kk.key)))
        })
      })
    }
    var MG = jk(2194);

    function kL(kk) {
      let {
        entryKey: Rk,
        onCount: jk
      } = kk;
      return (0, rk.useEffect)((() => (jk(Rk, 1), () => {
        jk(Rk, -1)
      })), [Rk, jk]), null
    }

    function RL(kk) {
      let {
        entry: Rk,
        onTouchPick: jk
      } = kk;
      const rk = (0, Cy.h)((() => {
        jk(Rk)
      }), "pointerup");
      return (0, cj.jsxs)("div", {
        ...VG.e,
        onPointerDown: kk => {
          VG.e.onPointerDown(kk), rk.onPointerDown(kk)
        },
        onPointerUp: kk => {
          VG.e.onPointerUp(kk), rk.onPointerUp(kk)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, cj.jsx)(jj.e, {
          name: Rk.icon,
          fixedWidth: !0
        }), Rk.name("MenuPageTabsDropdownRowName")]
      })
    }

    function jL(kk) {
      var Rk, jk;
      let {
        page: Yk
      } = kk;
      const {
        t: Qk
      } = (0, yk.D)(), {
        gameState: wk
      } = (0, Ek.p)(["gameState"]), Tk = PG(), ck = (0, ZE.j)(), Uk = (0, rk.useRef)(null), [Ak, Ck] = (0, rk.useState)((() => new Map)), Gk = (0, rk.useCallback)(((kk, Rk) => {
        Ck((jk => {
          var rk;
          return new Map(jk).set(kk, (null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : 0) + Rk)
        }))
      }), []);
      (0, rk.useEffect)((() => {
        const kk = Uk.current;
        return (0, MG.e)((() => (0, MG.z)() && (0, er.d)(kk)))
      }), []), (0, rk.useEffect)((() => {
        const kk = Uk.current,
          Rk = new ResizeObserver((Rk => {
            let [jk] = Rk;
            0 === jk.contentRect.height && (0, er.d)(kk)
          }));
        return Rk.observe(kk), () => {
          Rk.disconnect()
        }
      }), []);
      const Lk = Tk.filter((kk => null !== kk.Shown)),
        Dk = Tk.filter((kk => {
          var Rk;
          return null === kk.Shown || (null !== (Rk = Ak.get(kk.key)) && void 0 !== Rk ? Rk : 0) > 0
        })),
        bk = Tk.find((kk => hG(kk, Yk, ck))),
        Bk = kk => {
          kk !== bk && ((0, xk.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: kk.key
          }), kk.open())
        },
        Ik = kk => {
          (0, er.d)(Uk.current), Bk(kk)
        };
      return (0, cj.jsxs)("div", {
        ref: Uk,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: kk => {
          (0, Rj.bb)(kk.currentTarget)
        },
        children: [Lk.map((kk => (0, cj.jsx)(mG, {
          entry: kk,
          children: (0, cj.jsx)(kL, {
            entryKey: kk.key,
            onCount: Gk
          })
        }, kk.key))), (0, cj.jsx)(er.c, {
          options: Dk.map((kk => ({
            value: kk.key,
            label: (0, cj.jsx)(RL, {
              entry: kk,
              onTouchPick: Ik
            })
          }))),
          value: null !== (Rk = null === bk || void 0 === bk ? void 0 : bk.key) && void 0 !== Rk ? Rk : "",
          label: (0, cj.jsxs)(cj.Fragment, {
            children: [(0, cj.jsx)(jj.e, {
              name: null !== (jk = null === bk || void 0 === bk ? void 0 : bk.icon) && void 0 !== jk ? jk : "layer-group",
              fixedWidth: !0
            }), (0, cj.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === bk || void 0 === bk ? void 0 : bk.name("MenuPageTabsDropdownName"), void 0 === bk && (0, cj.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: Qk("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== wk,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: kk => {
            const Rk = Dk.find((Rk => Rk.key === kk.value));
            Bk(Rk)
          }
        })]
      })
    }
    var rL = jk(4178),
      YL = jk(39271),
      QL = jk(39280),
      wL = jk(5958),
      TL = jk(39282),
      cL = jk(1403);
    const yL = (0, rk.lazy)((() => Promise.all([jk.e(155), jk.e(264), jk.e(265)]).then((() => jk(42377))).then((kk => ({
      default: kk.CodeEditor
    })))));

    function UL() {
      Gk.g.openPage(bk.r.WORLD_CODE)
    }

    function AL() {
      null === Gk.g.topDialog() ? Gk.g.close() : Gk.g.closePage(bk.r.WORLD_CODE)
    }
    const CL = (0, rk.memo)((function(kk) {
        let {
          show: Rk
        } = kk;
        const {
          gameState: jk
        } = (0, Ek.p)(["gameState"]);
        return "inGame" === jk && (0, cj.jsx)(rk.Suspense, {
          fallback: null,
          children: (0, cj.jsx)(yL, {
            show: Rk,
            onOpen: UL,
            onClose: AL,
            isLobbyCode: !0
          })
        })
      })),
      EL = (0, yU.b)() ? (0, rk.lazy)((() => Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(324), jk.e(360), jk.e(359)]).then((() => jk(44668))))) : null;
    let GL = null;

    function LL() {
      return (0, yU.b)() ? Promise.all([jk.e(275), jk.e(320), jk.e(273), jk.e(324), jk.e(360), jk.e(359)]).then((() => jk(44668))).then((kk => {
        GL = kk.default
      })) : Promise.resolve()
    }
    const DL = (0, rk.memo)((function() {
      var kk, Rk, jk;
      const {
        t: wk
      } = (0, yk.D)(), {
        gameState: Tk,
        crosshairGameView: Uk,
        everythingMenuOverLoadingScreen: Ak,
        worldPanelHud: Ck
      } = (0, Ek.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Bk = function() {
        const [kk, Rk] = (0, rk.useState)((() => Ek.c.get("clientEscMenuOptions").legacyNavigationBar));
        return (0, Dk.e)("appManagerUpdated|clientEscMenuOptions", (kk => {
          Rk(kk.legacyNavigationBar)
        })), kk
      }(), dk = (0, Gk.l)(), lk = (0, cL.b)(dk), Sk = (0, Lk.p)(lk), qk = (0, Lk.j)(lk), nk = (0, Lk.g)(dk), Kk = "inGame" === Tk, {
        userContext: ak
      } = (0, Qk.d)(), pk = (0, mj.usePurchasesAllowed)(), [zk, Fk] = (0, rk.useState)(null), Hk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => {
        Sk === bk.r.CUSTOMISATION && (0, xk.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, rL.f)()
        })
      }), [Sk]), (0, rk.useEffect)((() => {
        !nk && Ek.c.get("everythingMenuOverLoadingScreen") && Ek.c.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [nk]);
      const Zk = Sk === bk.r.SHOP,
        tk = null !== (kk = GL) && void 0 !== kk ? kk : EL,
        Xk = (0, rk.useRef)(null),
        Jk = (0, rk.useCallback)((() => null !== Xk.current && (0, QE.f)(Xk.current)), []);
      (0, rk.useEffect)((() => Gk.g.registerStepBack(Jk)), [Jk]);
      const Nk = nk && !Uk && null === (0, Lk.x)(dk),
        vk = !(0, ck.isMobileApp)() && (0, wL.k)() && (0, ew.d)(ak.getPlayerRanks()) && (Kk || !0 !== (null === (Rk = (0, YY.n)()) || void 0 === Rk || null === (jk = Rk.ads) || void 0 === jk ? void 0 : jk.everyPage)),
        fk = vk && Nk && Sk !== bk.r.COSMETIC_SHOP && Sk !== bk.r.WORLD_CODE;
      const ik = !Kk,
        Vk = Nk && ik;
      let sk = ik || Sk === bk.C ? "1" : "0.85";
      null !== Ck && (sk = "0"), (0, rk.useLayoutEffect)((() => {
        if (Vk) return Ek.c.set({
          menuCoversPage: !0
        }), () => {
          Ek.c.set({
            menuCoversPage: !1
          })
        }
      }), [Vk]), (0, QL.b)("EverythingMenuShown", Nk), (0, QL.b)("EverythingMenuCoversPage", Vk);
      const uk = (0, rk.useRef)(null),
        Pk = Nk && Kk;
      (0, YL.e)(uk, Pk && qk, ".PauseMenuLeave", "leave"), (0, YL.e)(uk, Pk, ".EverythingMenuBody", "menu");
      const mk = null !== Sk && !Zk,
        hk = mk && Sk !== bk.r.WORLD_CODE && Bk,
        [gk, ek] = (0, rk.useState)(null),
        [Wk, Ok] = (0, rk.useState)(null),
        Mk = (0, rk.useMemo)((() => ({
          page: gk,
          tabs: Wk,
          body: Xk,
          pageTabs: hk
        })), [gk, Wk, hk]),
        [kR, RR] = (0, rk.useState)(0),
        jR = kR > 0;
      (0, YL.e)(uk, Pk && mk, jR ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const rR = (0, cj.jsx)("div", {
          className: "EverythingMenuBarTabs",
          ref: Ok
        }),
        YR = (0, cj.jsx)("div", {
          className: Yr()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== zk,
            EverythingMenuCloseButtonInBar: mk
          }),
          onClick: function() {
            var kk;
            const Rk = Kk || null === (kk = (0, YY.n)()) || void 0 === kk ? void 0 : kk.closeToHome;
            if (void 0 !== Rk) {
              if (Sk === bk.r.SETTINGS) {
                Gk.g.back();
                const kk = Gk.g.stack();
                if (kk.length > 0 && !(0, Lk.j)(kk)) return
              }
              Rk()
            } else Gk.g.back()
          },
          children: (0, cj.jsx)(Rj.f, {
            className: "EverythingMenuCloseButton",
            padBack: null === zk
          })
        });
      return (0, cj.jsx)(mw.b, {
        showing: nk,
        globallyUniqueKey: TU.c,
        alwaysMountChildren: !0,
        keepsMovement: Zk,
        doGameplayStartStopOnShow: Kk && Sk !== bk.r.WORLD_CODE,
        children: (0, cj.jsx)(gw.e, {
          className: Yr()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: Ak,
            EverythingMenuWorldTouchControl: "touchControls" === Ck
          }),
          show: Nk,
          children: (0, cj.jsx)(hw.e, {
            close: () => {
              Gk.g.back()
            },
            escDoesExit: Sk !== bk.r.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== zk ? ty : void 0,
            closeOnPressBackground: xy,
            children: (0, cj.jsxs)("div", {
              className: Yr()("EverythingMenu", {
                EverythingMenuWithBar: mk && !jR,
                EverythingMenuWithAd: fk
              }),
              ref: uk,
              style: {
                "--everythingMenuBodyBackgroundOpacity": sk
              },
              children: [(null !== Sk && !mk || qk && !Kk) && null === zk && YR, null !== Sk && null !== zk && (0, Yk.createPortal)(YR, zk), (0, cj.jsx)("div", {
                ref: Xk,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                "data-pad-tab-panel": !0,
                children: (0, cj.jsx)(MR.h.Provider, {
                  value: Mk,
                  children: (0, cj.jsxs)(MR.c.Provider, {
                    value: RR,
                    children: [dk.some((kk => "pause" === kk.kind)) && (0, cj.jsx)(PU, {
                      show: qk
                    }), (0, cj.jsx)(xw, {
                      show: Sk === bk.r.SETTINGS
                    }), (0, cj.jsx)(Pw, {
                      show: Sk === bk.r.CUSTOMISATION
                    }), (0, cj.jsx)(Yy.Provider, {
                      value: Fk,
                      children: (0, cj.jsx)(rk.Suspense, {
                        fallback: null,
                        children: (0, cj.jsx)(hy, {
                          show: Zk
                        })
                      })
                    }), (0, cj.jsx)(QU, {
                      show: Sk === bk.r.LOBBY_LEADERBOARD
                    }), pk && (0, cj.jsx)(YE, {
                      show: Sk === bk.r.COSMETIC_SHOP
                    }), !pk && (0, cj.jsx)(NC, {
                      show: Sk === bk.r.COSMETIC_SHOP
                    }), (0, cj.jsx)(zE, {
                      show: Sk === bk.r.SOCIAL
                    }), (0, cj.jsx)(XG, {
                      show: Sk === bk.r.SEASON_PASS
                    }), (0, cj.jsx)(CL, {
                      show: Sk === bk.r.WORLD_CODE
                    }), tk && Sk === bk.C && (0, cj.jsx)(rk.Suspense, {
                      fallback: null,
                      children: (0, cj.jsx)(tk, {})
                    })]
                  })
                })
              }), mk && (0, cj.jsxs)("div", {
                className: Yr()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: jR,
                  EverythingMenuBarWithPageTabs: hk
                }),
                "data-taps-while-playing": "touchControls" === Ck ? "" : void 0,
                children: [(0, cj.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!jR && (0, cj.jsx)(CU.g, {
                    place: "bar"
                  }), !hk && (0, cj.jsx)(kU.d, {
                    page: Sk
                  }), hk && (0, cj.jsx)(jL, {
                    page: Sk
                  }), hk && rR, (0, cj.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: ek
                  })]
                }), !hk && rR, hk && (0, cj.jsx)(OG, {
                  page: Sk
                }), (0, cj.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!Kk && (0, Ik.isDiscordClient)() && (0, cj.jsx)(Rj.T, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, or.r)()
                    },
                    children: wk("settingsMenu:exitGame")
                  }), pk && (0, cj.jsx)(iG, {}), null === zk && YR]
                })]
              }), (0, cj.jsx)(rk.Suspense, {
                fallback: null,
                children: (0, cj.jsx)(TL.b, {})
              }), vk && (0, cj.jsx)(gw.e, {
                ref: Hk,
                className: Yr()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: Zk
                }),
                show: fk,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, cj.jsx)(wE.d, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: Hk
                  },
                  showing: fk,
                  verticalAlign: "center",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })
          })
        })
      })
    }))
  },
  39195: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      h: () => Uk
    });
    const rk = jk.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Yk = jk.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Qk = jk.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      wk = jk.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Tk = jk.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      ck = new Map([
        [2100, rk],
        [5250, Qk],
        [11e3, wk],
        [22e3, Tk]
      ]);

    function yk(kk) {
      return ck.get(kk)
    }
    const Uk = Yk
  },
  39227: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      c: () => bk
    });
    jk(39231);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1606),
      ck = jk(1970),
      yk = jk(4641),
      Uk = jk(1867),
      Ak = jk(4277),
      Ck = jk(5021),
      Ek = jk(3228),
      Gk = jk(1413);

    function Lk(kk) {
      let {
        endsAt: Rk,
        className: jk,
        children: rk
      } = kk;
      return (0, Gk.jsxs)(Tk.b, {
        level: 2,
        as: "span",
        className: Qk()("NewPlayerDealClock", jk),
        children: [(0, Gk.jsx)(Uk.e, {
          name: "hourglass"
        }), (0, Gk.jsx)(yk.e, {
          toTime: Rk
        }), rk]
      })
    }

    function Dk(kk) {
      let {
        offered: Rk,
        needsLogin: jk,
        busy: rk,
        highlight: Yk,
        lit: yk,
        onBuy: Uk
      } = kk;
      const {
        t: Lk
      } = (0, wk.D)(), {
        pack: Dk
      } = Rk, bk = (0, Ck.f)(Rk.package), Bk = Lk("newPlayerDeal:split", {
        usual: Dk.usualGems.toLocaleString(),
        bonus: (Dk.gems - Dk.usualGems).toLocaleString()
      });
      return (0, Gk.jsxs)(Tk.b, {
        level: 2,
        className: Qk()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Yk
        }),
        children: [(0, Gk.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [yk && (0, Gk.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Gk.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Gk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Gk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Gk.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Gk.jsx)("img", {
            src: Ek.b[Rk.tier],
            alt: "",
            draggable: !1
          }), (0, Gk.jsx)(Tk.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Lk("newPlayerDeal:tag")
          })]
        }), (0, Gk.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Gk.jsx)(Ak.g, {
            className: "NewPlayerDealPackAmount",
            amount: Dk.gems
          }), yk && (0, Gk.jsx)(Tk.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Bk
          }), !yk && (0, Gk.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Bk
          })]
        }), (0, Gk.jsx)(ck.j, {
          className: "NewPlayerDealBuy",
          loading: rk,
          onClick: Uk,
          ariaLabel: Lk("newPlayerDeal:buyLabel", {
            amount: Dk.gems.toLocaleString(),
            price: bk
          }),
          children: Lk(jk ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: bk
          })
        })]
      })
    }

    function bk(kk) {
      let {
        view: Rk,
        needsLogin: jk,
        busy: Yk,
        highlight: ck,
        lit: yk = !1,
        limitBelow: Uk = !0,
        onBuy: Ak
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return (0, Gk.jsxs)("div", {
        className: Qk()("NewPlayerDealPacks", Rk.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Rk.packs.map(((kk, Rk) => (0, Gk.jsxs)(rk.Fragment, {
          children: [Rk > 0 && (0, Gk.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Gk.jsx)("i", {})
          }), (0, Gk.jsx)(Dk, {
            offered: kk,
            needsLogin: jk,
            busy: Yk,
            highlight: ck === kk.pack.packageId,
            lit: yk,
            onBuy: () => {
              Ak(kk)
            }
          })]
        }, kk.pack.packageId))), Uk && (0, Gk.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Gk.jsx)(Tk.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Ck("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39233: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => qk,
      f: () => Kk
    });
    jk(39231);
    var rk = jk(4712),
      Yk = jk(1995),
      Qk = jk(4706),
      wk = jk(4767),
      Tk = jk(4827),
      ck = jk(4742),
      yk = jk(1528),
      Uk = jk(1828),
      Ak = jk(1454),
      Ck = jk(1970),
      Ek = jk(1867),
      Gk = jk(4277),
      Lk = jk(4655),
      Dk = jk(4779),
      bk = jk(4619),
      Bk = jk(4622),
      Ik = jk(4624),
      dk = jk(1413);
    const lk = new Tk.d(ck.getBillingClient, ck.addPurchaseRecordListener);

    function Sk(kk, Rk) {
      return (null === kk || !(0, bk.q)(kk)) && ((0, Yk.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Rk.pack.packageId}`
      }), null !== kk && (0, bk.u)(kk), (0, Dk.t)() || qk(Rk.pack.gems), !0)
    }

    function qk(kk) {
      Uk.NotificationProvider.showCustomPopup({
        body: Rk => (0, dk.jsx)(nk, {
          gems: kk,
          close: Rk
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function nk(kk) {
      let {
        gems: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, dk.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, dk.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, dk.jsx)(Ek.e, {
            name: "circle-check"
          }), (0, dk.jsx)(Gk.g, {
            amount: Rk
          }), (0, dk.jsx)("span", {
            children: rk("newPlayerDeal:added")
          })]
        }), (0, dk.jsx)(Ck.j, {
          className: "NewPlayerDealAddedOk",
          onClick: jk,
          children: rk("general:ok")
        })]
      })
    }

    function Kk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: jk
      } = (0, Ak.d)(), Yk = (kk, jk) => {
        Rk(), (0, Qk.b)(kk, jk, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Tk,
        notice: yk,
        buy: Uk
      } = (0, wk.c)(Yk), Ck = (0, ck.usePageBillingEligible)(jk), Ek = (0, Bk.l)(), Gk = null === Ek ? !Ck : Ek.guest && !jk.isLoggedIn();
      return {
        purchaseUnderWay: Tk,
        notice: yk,
        needsLogin: Gk,
        buyPack: function(Rk, Qk) {
          (0, bk.B)("new_player_deal.buy", (0, Ik.d)(Rk.arm, kk, Qk.pack.packageId)), null === Ek ? Uk(function(kk) {
            return {
              sku: kk.pack.packageId,
              tier: kk.tier,
              amount: kk.pack.gems,
              bonusPercent: 0,
              package: kk.package
            }
          }(Qk), null, "newPlayerDeal", {
            followPending: !1
          }).then((kk => {
            ! function(kk, Rk, jk) {
              const Yk = (0, bk.e)(Rk);
              switch (kk.kind) {
                case "completed":
                  Sk(Yk, jk);
                  break;
                case "pending":
                case "blocked":
                  lk.followForPage(kk.intentId, (() => {
                    Lk.premiumCurrencyWalletStore.refresh(), Sk(Yk, jk)
                  }));
                  break;
                case "unknownPackage":
                  (0, bk.H)(Rk, null);
                  break;
                case "failed":
                  kk.errorKey === rk.g.newPlayerDealUnavailable && (0, bk.H)(Rk, null)
              }
            }(kk, jk, Qk)
          })) : Gk ? Yk(Qk.pack.packageId, null) : Sk((0, bk.e)(jk), Qk) && (0, Dk.t)() && (0, Dk.y)({
            amount: Qk.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Qk.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39282: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Sk,
      c: () => nk,
      f: () => qk
    });
    var rk = jk(76),
      Yk = jk(460),
      Qk = jk(4311),
      wk = jk(1606),
      Tk = jk(1970),
      ck = jk(1867),
      yk = jk(1528),
      Uk = jk(21),
      Ak = jk(1397),
      Ck = jk(39285),
      Ek = jk(39291),
      Gk = jk(39325);
    const Lk = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Dk(kk, Rk) {
      const jk = 0 === kk.kills ? null : Rk(1 === kk.kills && kk.finalKill ? "postMatch:potgFinalKill" : Lk[Math.min(kk.kills, Lk.length - 1)]);
      if (0 === kk.beds) return null !== jk && void 0 !== jk ? jk : "";
      if (null === jk) return 1 === kk.beds ? Rk("postMatch:potgBedBreak") : Rk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      const rk = 1 === kk.beds ? Rk("postMatch:potgBedBreakJoined") : Rk("postMatch:potgBedBreaks", {
        count: String(kk.beds)
      });
      return Rk("postMatch:potgKillsAndBeds", {
        kills: jk,
        beds: rk
      })
    }
    var bk = jk(39332),
      Bk = jk(1413);
    let Ik = null;
    const dk = new Set;

    function lk() {
      const kk = qk(),
        Rk = function() {
          const [kk, Rk] = (0, rk.useState)(Ik);
          return (0, rk.useEffect)((() => {
            const kk = () => {
              Rk(Ik)
            };
            return dk.add(kk), kk(), () => {
              dk.delete(kk)
            }
          }), []), kk
        }(),
        jk = (0, bk.g)(),
        Yk = (0, Ck.c)(),
        {
          isUiHidden: Qk
        } = (0, Uk.p)(["isUiHidden"]);
      return null === kk || Rk === kk.key || jk || Yk || Qk ? null : kk
    }

    function Sk() {
      const kk = lk(),
        Rk = function() {
          const {
            isTouchScreen: kk,
            menuStack: Rk
          } = (0, Uk.p)(["isTouchScreen", "menuStack"]);
          return !kk && (0, Ak.g)(Rk) && !(0, Ak.h)(Rk, Yk.r.SHOP) && !(0, Ak.h)(Rk, Yk.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: jk
        } = (0, Uk.p)(["crosshairGameView"]);
      return null === kk || !Rk || jk ? null : (0, Bk.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Bk.jsx)(nk, {
          offer: kk,
          close: () => {
            ! function(kk) {
              Ik = kk;
              for (const Rk of dk) Rk()
            }(kk.key)
          }
        })
      })
    }

    function qk() {
      const kk = (0, Qk.i)("matchReplay");
      return null !== kk && (0, Ek.d)(kk.key) ? null : kk
    }

    function nk(kk) {
      let {
        offer: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, Bk.jsxs)(wk.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Rk.play && (0, Bk.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Bk.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: rk("postMatch:playOfTheGame", {
              name: Rk.play.name
            })
          }), (0, Bk.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Dk(Rk.play, rk)
          })]
        }), (0, Bk.jsxs)(Tk.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var kk, jk;
            (0, Ek.i)(Rk.key, null !== (kk = null === (jk = Rk.play) || void 0 === jk ? void 0 : jk.playerEntityId) && void 0 !== kk ? kk : null).catch(Gk.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Bk.jsx)(ck.e, {
            name: "play"
          }), " ", null !== Rk.play ? rk("postMatch:watch") : rk("postMatch:watchMatch")]
        }), void 0 !== jk && (0, Bk.jsx)(Tk.f, {
          className: "MatchReplayCardClose",
          onClick: jk,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38939: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ek
    });
    var rk = jk(76),
      Yk = jk(1593),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(38943),
      ck = jk(1454),
      yk = jk(1970),
      Uk = jk(2307),
      Ak = jk(1867),
      Ck = jk(1413);

    function Ek(kk) {
      var Rk;
      let {
        onRenamed: jk,
        passEscape: Ek = !1,
        autoFocus: Gk = !1
      } = kk;
      const {
        t: Lk
      } = (0, Qk.D)(), {
        userContext: Dk
      } = (0, ck.d)(), [bk, Bk] = (0, rk.useState)(null !== (Rk = Dk.getPlayerName()) && void 0 !== Rk ? Rk : ""), [Ik, dk] = (0, rk.useState)(null), [lk, Sk] = (0, rk.useState)(!1), qk = (0, rk.useRef)(null), nk = (0, rk.useRef)(jk);
      nk.current = jk;
      const Kk = (0, rk.useRef)(!0);

      function ak(kk) {
        kk !== bk && ((0, Yk.m)(kk) ? (kk = (0, Yk.o)(kk), dk(Lk("homePage:nameCharacters"))) : dk(null), qk.current && (qk.current.value = kk), Bk(kk))
      }
      return (0, rk.useEffect)((() => (Kk.current = !0, () => {
        Kk.current = !1
      })), []), (0, rk.useEffect)((() => {
        var kk;
        Bk(null !== (kk = Dk.getPlayerName()) && void 0 !== kk ? kk : "")
      }), [Dk]), (0, rk.useEffect)((() => {
        var kk;
        Gk && (null === (kk = qk.current) || void 0 === kk || kk.focus())
      }), []), (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Ck.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [wk.featureFlags.canChangeName && (0, Ck.jsx)(Uk.d, {
              className: "EnterName",
              placeholderText: Lk("homePage:enterName"),
              maxLength: Yk.i,
              defaultValue: bk,
              onValueChange: kk => {
                ak(kk)
              },
              forcedText: lk || !wk.featureFlags.canChangeName ? bk : null,
              blurOnEnter: !0,
              passEscape: Ek,
              domRef: qk
            }), (0, Ck.jsx)(yk.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                ak((0, Yk.g)())
              },
              children: (0, Ck.jsx)(Ak.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !wk.featureFlags.canChangeName && (0, Ck.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Yk.d)(bk, !wk.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Ck.jsx)(yk.d, {
            className: "ChooseNameButton",
            disabled: lk || bk === Dk.getPlayerName(),
            onClick: () => {
              bk.length < Yk.j ? dk(Lk("homePage:changeNameMinLengthError", {
                length: Yk.j
              })) : bk.length > Yk.i ? dk(Lk("homePage:changeNameMaxLengthError", {
                length: Yk.i
              })) : (Sk(!0), dk(null), (0, Tk.l)(Dk, bk).then((kk => {
                var Rk;
                "changed" === kk.outcome && (null === (Rk = nk.current) || void 0 === Rk || Rk.call(nk, kk.name));
                Kk.current && (Sk(!1), "taken" === kk.outcome ? dk(Lk("homePage:nameTaken")) : "refused" === kk.outcome ? dk(kk.message) : "failed" === kk.outcome && dk(Lk((0, Tk.i)(kk.failure))))
              })))
            },
            children: Lk("general:choose")
          })]
        }), Ik && (0, Ck.jsx)("div", {
          className: "ChooseAccNameError",
          children: Ik
        })]
      })
    }
  },
  39100: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck
    });
    var rk = jk(1606),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1995),
      Tk = jk(1992),
      ck = jk(2782),
      yk = jk(2571),
      Uk = jk(1413);

    function Ak(kk) {
      return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
        ...kk,
        style: {
          ...kk.style,
          colour: void 0,
          color: void 0
        }
      } : kk)) : kk
    }

    function Ck(kk) {
      var Rk, jk;
      let {
        title: Yk,
        buttonText: Ck,
        onClick: Ek,
        analyticsClick: Gk,
        touchPressOn: Lk,
        compact: Dk = !1
      } = kk;
      return (0, Uk.jsxs)(rk.b, {
        level: 2,
        className: Qk()("ShopHyperOffer", {
          Compact: Dk
        }),
        "data-pad-focusable": !0,
        ...(0, wk.getAnalyticsClickAttributes)(Gk),
        ...Lk ? (0, Tk.h)(Ek, Lk) : {
          onClick: Ek
        },
        children: [(0, Uk.jsx)(ck.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Uk.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Uk.jsx)(yk.e, {
            text: null !== (Rk = Ak(Yk)) && void 0 !== Rk ? Rk : ""
          })
        }), !Dk && void 0 !== Ck && (0, Uk.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Uk.jsx)(yk.e, {
            text: null !== (jk = Ak(Ck)) && void 0 !== jk ? jk : ""
          })
        })]
      })
    }
  },
  38932: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      e: () => Uk
    });
    var rk = jk(1528),
      Yk = jk(117),
      Qk = jk(7279),
      wk = jk(1454),
      Tk = jk(1970),
      ck = jk(1867),
      yk = jk(1413);

    function Uk(kk) {
      return Yk.featureFlags.useLogin && (null !== kk.loggedInInfo || kk.isLoggedIn())
    }

    function Ak(kk) {
      let {
        className: Rk
      } = kk;
      const {
        t: jk
      } = (0, rk.D)(), {
        userContext: Yk
      } = (0, wk.d)();
      return Uk(Yk) ? (0, yk.jsxs)(Tk.T, {
        onClick: () => {
          (0, Qk.f)(Yk.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Yk.type
        },
        className: Rk,
        children: [(0, yk.jsx)(ck.e, {
          name: "right-from-bracket"
        }), jk("auth:signOut")]
      }) : null
    }
  },
  38951: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => bk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(7102),
      wk = jk(1528),
      Tk = jk(1867),
      ck = jk(1970),
      yk = jk(2015),
      Uk = jk(1828),
      Ak = jk(4461),
      Ck = jk(1606),
      Ek = jk(1413);
    const Gk = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Lk(kk) {
      let {
        platform: Rk
      } = kk;
      const jk = "youtube" === Rk;
      return (0, Ek.jsxs)("span", {
        className: Yk()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: jk
        }),
        children: [jk && (0, Ek.jsx)(Ak.b, {
          variant: "white"
        }), !jk && (0, Ek.jsx)(Tk.e, {
          name: Gk[Rk].icon,
          kit: "brands"
        })]
      })
    }

    function Dk(kk) {
      let {
        platform: Rk,
        link: jk,
        editable: rk,
        userContext: Yk,
        onLinksUpdated: Ak
      } = kk;
      const {
        t: Dk
      } = (0, wk.D)(), bk = Gk[Rk];
      if (!jk && !rk) return null;

      function Bk() {
        var kk;
        if (!Yk || !Ak) return;
        Uk.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: bk.name
            }
          },
          prefixText: Qk.s[Rk],
          placeholderText: "playBloxd",
          initialValue: null !== (kk = null === jk || void 0 === jk ? void 0 : jk.handle) && void 0 !== kk ? kk : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: jk ? "general:remove" : void 0
        }).getResult().then((async kk => {
          if ("notificationTornDown" !== kk && null !== kk) try {
            "submit" === kk.type ? await yk.d.setSocialLink(Yk, Rk, kk.value) : await yk.d.clearSocialLink(Yk, Rk), Ak()
          } catch (jk) {
            console.error("Failed to update social link", jk), Uk.NotificationProvider.showAlertPopup({
              title: jk.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (jk) {
        const kk = `@${jk.handle}`;
        return (0, Ek.jsxs)(Ck.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": bk.color
          },
          href: jk.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ek.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ek.jsx)(Lk, {
              platform: Rk
            }), (0, Ek.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ek.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: kk
              })
            })]
          }), rk && (0, Ek.jsx)(Ck.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, ck.hb)({
              stopPropagation: !0
            }),
            onClick: kk => {
              kk.stopPropagation(), kk.preventDefault(), Bk()
            },
            children: (0, Ek.jsx)(Tk.e, {
              name: "pen-to-square"
            })
          }), !rk && (0, Ek.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ek.jsx)(Tk.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ek.jsxs)(Ck.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": bk.color
        },
        ...(0, ck.hb)(),
        onClick: () => {
          Bk()
        },
        children: [(0, Ek.jsx)(Lk, {
          platform: Rk
        }), (0, Ek.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ek.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: bk.name
          }), (0, Ek.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Dk("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ek.jsx)(Ck.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ek.jsx)(Tk.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function bk(kk) {
      let {
        socialLinks: Rk,
        editable: jk = !1,
        userContext: rk,
        onLinksUpdated: Yk
      } = kk;
      if (!jk && 0 === Rk.length) return null;
      const wk = new Map(Rk.map((kk => [kk.platform, kk]))),
        Tk = jk ? Qk.p : Rk.map((kk => kk.platform));
      return (0, Ek.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ek.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Tk.map((kk => (0, Ek.jsx)(Dk, {
            platform: kk,
            link: wk.get(kk),
            editable: jk,
            userContext: rk,
            onLinksUpdated: Yk
          }, kk)))
        })
      })
    }
  },
  39190: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(1413);

    function Yk(kk) {
      let {
        title: Rk
      } = kk;
      return (0, rk.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, rk.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Rk
        })
      })
    }
  },
  38570: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      prefetchStoreOffers: () => wk
    });
    var rk = jk(21),
      Yk = jk(4738),
      Qk = jk(9987);

    function wk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === rk.c.get("gameState");
      (0, Yk.k)(), kk && (0, Qk.d)()
    }
  },
  39131: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1413);

    function wk(kk) {
      let {
        owned: Rk,
        total: jk
      } = kk;
      return jk <= 1 ? null : (0, Qk.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: jk
        }, ((kk, jk) => (0, Qk.jsx)("span", {
          className: Yk()("TierPip", {
            Filled: jk < Rk
          })
        }, jk)))
      })
    }
  },
  39280: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(76);

    function Yk(kk, Rk) {
      (0, rk.useLayoutEffect)((() => {
        if (!Rk) return;
        const jk = document.documentElement.classList;
        return jk.add(kk), () => {
          jk.remove(kk)
        }
      }), [kk, Rk])
    }
  },
  39140: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = (0, jk(1907).g)((kk => kk.PadLobbyShortcuts))
  },
  39135: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Ek,
      B: () => Ck,
      C: () => ck,
      E: () => Uk,
      H: () => Bk,
      e: () => Qk,
      h: () => Yk,
      i: () => Tk,
      k: () => Ak,
      n: () => yk,
      r: () => wk,
      s: () => Lk,
      w: () => Dk,
      x: () => Ik
    });
    var rk = jk(472);
    const Yk = "bedwarsHud:",
      Qk = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function wk(kk) {
      if ("" !== kk) return {
        "--team": (0, rk.S)(kk),
        "--teamText": (0, rk.U)(kk)
      }
    }

    function Tk(kk) {
      return `${(0,rk.Q)(kk)} Bed`
    }

    function ck(kk) {
      const Rk = /^_?(\w+) Bed$/.exec(kk);
      return Rk ? (0, rk.J)(Rk[1]) : null
    }

    function yk(kk, Rk) {
      return kk(`${Yk}team_${Rk}`)
    }

    function Uk(kk, Rk) {
      return [...kk.filter((kk => {
        let [jk] = kk;
        return jk === Rk
      })), ...kk.filter((kk => {
        let [jk] = kk;
        return jk !== Rk
      }))]
    }

    function Ak(kk, Rk) {
      return kk(`${Yk}phase_${Rk}`)
    }

    function Ck(kk) {
      switch (kk) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function Ek(kk) {
      return "slowerRespawns" === kk ? "hourglass" : "shield-halved"
    }
    const Gk = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Lk(kk, Rk, jk) {
      return Gk.has(Rk) ? kk(`${Yk}upgrade_${Rk}`, {
        level: (0, rk.K)(jk)
      }) : kk("alarm" === Rk && jk >= 2 ? `${Yk}upgrade_recallAlarm` : `${Yk}upgrade_${Rk}`)
    }

    function Dk(kk) {
      return kk.chest ? null : Qk.map((Rk => {
        let jk = 0;
        for (const Yk of kk.player) {
          var rk;
          if ((null === Yk || void 0 === Yk ? void 0 : Yk.name) === Rk) jk += null !== (rk = Yk.amount) && void 0 !== rk ? rk : 1
        }
        return jk
      })).join(",")
    }

    function bk(kk) {
      return kk.split(",").map(Number)
    }

    function Bk(kk, Rk) {
      const jk = null === Rk ? void 0 : bk(Rk);
      return Object.fromEntries(Qk.map(((Rk, rk) => {
        var Yk;
        const Qk = kk[Rk],
          wk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.amount) && void 0 !== Yk ? Yk : 0,
          Tk = null === Qk || void 0 === Qk ? void 0 : Qk.inventoryAmount;
        return [Rk, jk && void 0 !== Tk ? Math.max(0, wk + jk[rk] - Tk) : wk]
      })))
    }

    function Ik(kk, Rk) {
      const jk = bk(Rk);
      return Qk.every(((Rk, rk) => {
        var Yk;
        return (null === (Yk = kk[Rk]) || void 0 === Yk ? void 0 : Yk.inventoryAmount) === jk[rk]
      }))
    }
  },
  39008: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return kk && !Rk
    }
    jk.d(Rk, {
      b: () => rk
    })
  },
  38943: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Bk,
      i: () => yk,
      l: () => Lk,
      m: () => Gk
    });
    var rk = jk(761),
      Yk = jk(1593),
      Qk = jk(1543),
      wk = jk(1463),
      Tk = jk(2368);
    const ck = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function yk(kk) {
      return ck[kk]
    }

    function Uk(kk) {
      return (0, Tk.d)(kk) ? "outdated" : kk instanceof rk.d ? 429 === kk.httpCode ? "busy" : "server" : "offline"
    }

    function Ak(kk, Rk, jk) {
      return (0, wk.postJsonWithMetricsCookiesAndJsonResponse)(`${Qk.clientSideServerUrls.indexUrl}${Rk}`, jk, {
        retries: 3
      }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", Rk, kk), {
        outcome: "failed",
        failure: Uk(kk)
      })))
    }

    function Ck(kk) {
      return "outcome" in kk && "failed" === kk.outcome
    }

    function Ek(kk) {
      return console.error("Error when trying to get with new name from DB", kk), {
        outcome: "refused",
        message: kk
      }
    }
    async function Gk(kk) {
      const Rk = await Ak(kk, "/index/name/random", {});
      return Ck(Rk) ? Rk : "err" in Rk ? Ek(Rk.err) : (kk.setPlayerName(Rk.name), {
        outcome: "changed",
        name: Rk.name
      })
    }
    async function Lk(kk, Rk) {
      const jk = await Ak(kk, "/index/name/update", {
        name: Rk
      });
      return Ck(jk) ? jk : "err" in jk ? Ek(jk.err) : jk.nameExists ? {
        outcome: "taken"
      } : (kk.setPlayerName(Rk), {
        outcome: "changed",
        name: Rk
      })
    }

    function Dk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const rk = 1 === Rk ? 1 : 10 ** (Rk - 1),
        Qk = String(rk + Math.floor(jk() * (10 ** Rk - rk)));
      return `${kk.slice(0,Yk.i-Rk)}${Qk}`
    }
    const bk = [1, 2, 3, 4];
    async function Bk(kk, Rk) {
      const jk = await Lk(kk, Rk);
      if ("taken" !== jk.outcome) return jk;
      for (const rk of bk) {
        const jk = Dk(Rk, rk),
          Yk = await Lk(kk, jk);
        if ("taken" !== Yk.outcome) return Yk
      }
      return {
        outcome: "taken"
      }
    }
  },
  39026: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => Qk,
      g: () => wk
    });
    var rk = jk(38874);
    let Yk = null;

    function Qk(kk) {
      Yk = null === kk ? null : {
        ...kk
      }
    }

    function wk(kk) {
      return null === Yk ? kk : {
        horizontal: Math.min(kk.horizontal, Yk.horizontal),
        vertical: Math.min(kk.vertical, Yk.vertical)
      }
    }

    function Tk(kk) {
      const [Rk, jk] = (0, rk.d)(kk);
      return null === Yk ? [Rk, jk] : [Math.max(kk[0], Math.min(Rk, Yk.horizontal)), Math.max(kk[1], Math.min(jk, Yk.vertical))]
    }
  },
  39019: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      g: () => ck
    });
    var rk = jk(21);
    const Yk = 24,
      Qk = "farNametags",
      wk = 1e5;

    function Tk() {
      var kk;
      return null === (kk = rk.c.get("showDistantNametags")) || void 0 === kk || kk
    }

    function ck() {
      var kk;
      return null !== (kk = function() {
        const kk = new URLSearchParams(window.location.search).get(Qk),
          Rk = null === kk || "" === kk ? NaN : Number(kk);
        return Number.isFinite(Rk) && Rk >= 0 ? Math.min(Rk, wk) : null
      }()) && void 0 !== kk ? kk : Tk() ? 0 : Yk
    }
  },
  39028: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      f: () => Uk,
      i: () => yk
    });
    var rk = jk(975),
      Yk = jk(117),
      Qk = jk(800),
      wk = jk(1066);
    const Tk = new Set;

    function ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tk;
      if (wk.e) return;
      const Rk = (0, Yk.pageOperatingSystem)();
      if ("android" !== Rk && "windows" !== Rk) return;
      if ("windows" === Rk) {
        if ((0, wk.d)("webgl_default")) return;
        return kk => "qualcomm" === (0, Yk.normaliseGpuVendor)((0, Qk.b)(kk).vendor)
      }
      const jk = (0, rk.q)();
      return null !== jk && kk.has(jk) ? kk => (0, rk.o)((0, Qk.b)(kk).vendor, jk) : void 0
    }

    function yk(kk, Rk) {
      return "override" === kk ? () => !0 : Rk()
    }
    async function Uk() {
      try {
        const kk = ck(),
          Rk = navigator.gpu;
        if (void 0 === kk || void 0 === Rk) return !1;
        const jk = await (0, Qk.q)(Rk, {
          seed: !1,
          compatibility: kk
        });
        return "string" !== typeof jk && jk.compatibility && !(0, Qk.i)(jk.adapter)
      } catch (kk) {
        return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
      }
    }
  },
  39137: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      g: () => wk
    });
    const rk = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function Yk(kk) {
      let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const Rk = kk < 0 ? "-" : "",
            jk = Math.abs(kk);
          return jk >= 10 ? `${Rk}${jk.toFixed(1).replace(/\.0$/,"")}` : `${Rk}${jk.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Rk = BigInt(Math.floor(kk))
      } else Rk = kk;
      const Yk = Rk < 0n ? -Rk : Rk,
        Qk = Rk < 0n ? "-" : "",
        wk = Yk.toString();
      if (wk.length <= jk) return `${Qk}${wk}`;
      const Tk = 3 * Math.floor((wk.length - 1) / 3);
      if (Tk < 3) return `${Qk}${wk}`;
      if (Tk > 3 * rk.length) {
        const kk = wk[0],
          Rk = wk.slice(1, 3).replace(/0+$/, "");
        return `${Qk}${Rk?`${kk}.${Rk}`:kk}e${wk.length-1}`
      }
      const {
        threshold: ck,
        suffix: yk
      } = rk[rk.length - Tk / 3], Uk = Yk / ck, Ak = Number(1000n * (Yk % ck) / ck), Ck = Number(Uk) + Ak / 1e3;
      let Ek;
      return Ek = Ck >= 100 ? Math.floor(Ck).toString() : Ck >= 10 ? Ck.toFixed(1).replace(/\.0$/, "") : Ck.toFixed(2).replace(/\.?0+$/, ""), `${Qk}${Ek}${yk}`
    }
    const Qk = rk.map((kk => {
      let {
        threshold: Rk,
        suffix: jk
      } = kk;
      return {
        threshold: Number(Rk),
        suffix: jk
      }
    })).filter((kk => {
      let {
        threshold: Rk
      } = kk;
      return Number.isFinite(Rk)
    }));

    function wk(kk) {
      const Rk = Math.abs(kk),
        jk = kk < 0 ? "-" : "";
      for (const {
          threshold: rk,
          suffix: Yk
        }
        of Qk)
        if (Rk >= rk) {
          const kk = Rk / rk;
          if (kk >= 1e3) return `${jk}${Rk.toExponential(2).replace("e+","e")}`;
          let Qk;
          return Qk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${jk}${Qk}${Yk}`
        } return `${jk}${Rk}`
    }
  },
  38874: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(933);

    function Yk(kk) {
      return [Math.max(rk.e.maxChunkHorizAddDistance, kk[0]), Math.max(rk.e.maxChunkVertAddDistance, kk[1])]
    }
  },
  39237: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = 10
  },
  38883: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      f: () => Yk,
      j: () => Tk,
      n: () => Qk,
      o: () => wk
    });
    const rk = 4194304,
      Yk = 16777216,
      Qk = 25,
      wk = 4096,
      Tk = 8192
  },
  38879: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      e: () => ck,
      f: () => Yk,
      g: () => Tk,
      k: () => wk,
      m: () => Uk,
      p: () => yk,
      q: () => Ak
    });
    var rk = jk(38883);
    const Yk = "/v1/part",
      Qk = "/v1/finish",
      wk = "/v1/release",
      Tk = "/v1/relay",
      ck = rk.d,
      yk = 6e4,
      Uk = 15e3;

    function Ak(kk) {
      return Math.ceil(kk / 16384 * 1e3)
    }
  },
  39231: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);