export const id = 266;
export const ids = [266, 303];
export const modules = {
  38644: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      EverythingMenu: () => Xh,
      preloadAchievementsBody: () => Hh
    });
    var Me = Ne(64),
      qe = Ne(80),
      ye = Ne(1458),
      Ye = Ne(1195),
      te = Ne(4262),
      le = Ne(99),
      se = Ne(1535),
      Qe = Ne(2640),
      xe = Ne(6964),
      Re = Ne(1900),
      Le = Ne(23),
      me = Ne(1381),
      he = Ne(1389),
      ue = Ne(1966),
      He = Ne(449),
      Xe = Ne(755),
      de = Ne(846),
      Ve = Ne(38650),
      Fe = Ne(2608),
      Se = Ne(5102),
      Ze = Ne(1889),
      je = Ne(37),
      Ke = Ne(6846);
    const ze = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function We(ee) {
      return ze.has(ee) ? Qe.gameBridge.lookup("SF", null) : null
    }

    function ke(ee) {
      if (!(0, Xe.B)(Le.d.get("clientEscMenuOptions")[ee])) return Le.d.get("clientEscMenuOptions")[ee];
      const Pe = We(ee);
      return null !== Pe ? Pe[ze.get(ee)] : je.k.getItem(ee)
    }

    function De(ee, Pe, Ne) {
      return null !== Ne && ee >= Pe && Ne > ee
    }

    function Je(ee) {
      let Pe, Ne = null;
      const Me = {
        own(Me) {
          const qe = function(ee, Pe) {
            if ((0, Xe.B)(je.k.getItem(ee))) return null;
            const Ne = "vertical" === ze.get(ee) ? 1 : 0;
            return (0, Fe.h)((0, xe.d)()[Ne], Pe[Ne], (0, Ve.c)(Pe)[Ne])
          }(ee, Me);
          return void 0 !== Pe && qe === Pe || (Ne = qe), Ne
        },
        toSave(ee, Ne, qe) {
          const ye = Me.own(qe);
          return Pe = De(ee, Ne, ye) ? ye : ee, Pe
        }
      };
      return Me
    }

    function ve(ee, Pe, Ne) {
      return Me => {
        const qe = Pe.own(Ne);
        return De(Me, ee, qe) ? `\u2066${`${qe}\xa0\u2192\xa0${Me}`}\u2069` : String(Me)
      }
    }

    function pe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
      if ("useTouchControls" === ee) return void(0, Ke.d)(Pe);
      ee in Le.d.get("clientEscMenuOptions") && Le.d.setClientEscMenuOptions({
        [ee]: Pe
      });
      const Me = We(ee);
      null !== Me && Qe.gameBridge.send("setChunkAddDistance", {
        ...Me,
        [ze.get(ee)]: Pe
      }), je.k.setItem(ee, Ne)
    }
    var Ae = Ne(916),
      ne = Ne(1993);
    const Ue = /party\s*voice/i;
    let we = !1;

    function Ee(ee) {
      return Object.keys(ee).some((ee => ee.startsWith("__reactFiber$")))
    }
    const Te = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function oe(ee) {
      var Pe;
      return (null !== (Pe = ee.textContent) && void 0 !== Pe ? Pe : "").replace(/\s+/g, " ").trim()
    }

    function ge(ee) {
      for (const Pe of function(ee) {
          const Pe = new Set;
          for (const Ne of ee.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Pe.add(Ne);
          for (const Ne of [ee, ...ee.querySelectorAll(Te)])
            for (const ee of Ne.children) Pe.add(ee);
          return [...Pe]
        }(ee))
        if (!Ee(Pe) || !Pe.matches(Te) && Ue.test(oe(Pe))) return Pe;
      return null
    }

    function Ge(ee) {
      return ee.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const re = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Be(ee) {
      const Pe = document.createTreeWalker(ee, NodeFilter.SHOW_TEXT, {
        acceptNode: ee => {
          var Pe, Ne;
          return re.has(null !== (Pe = null === (Ne = ee.parentElement) || void 0 === Ne ? void 0 : Ne.tagName.toUpperCase()) && void 0 !== Pe ? Pe : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let ye = Pe.nextNode(); null !== ye; ye = Pe.nextNode()) {
        var Ne;
        const ee = (null !== (Ne = ye.textContent) && void 0 !== Ne ? Ne : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ee) {
          var Me, qe;
          return (null !== (Me = null === (qe = ee.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === qe ? void 0 : qe[0]) && void 0 !== Me ? Me : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Ce(ee, Pe) {
      const Ne = Ge(Pe).slice(0, 40) || "blank";
      return `${(Ge(ee.toLowerCase())||"none").slice(0,Math.max(23,Ae.ob-1-Ne.length))}:${Ne}`.slice(0, Ae.ob)
    }
    const fe = ["bug", "feedback"],
      Ie = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ie = ["idea", "balance", "like", "dislike", "other"],
      Oe = {
        bug: Ie,
        feedback: ie
      },
      ce = ["minor", "moderate", "urgent"];
    const ae = ["image/png", "image/jpeg", "image/webp"],
      be = [...ae, "video/mp4", "video/webm"];
    const eP = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      PP = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var NP = Ne(38656),
      MP = Ne(742),
      qP = Ne(1565),
      yP = Ne(1541),
      YP = Ne(1464);
    const tP = 1024 * Number.parseInt("32KB", 10),
      lP = ["recentErrors", "deviceLines"];

    function sP(ee) {
      var Pe;
      return (new TextEncoder).encode(null !== (Pe = JSON.stringify(ee)) && void 0 !== Pe ? Pe : "").length
    }

    function QP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ee, Pe;
          const Ne = null !== (ee = null === (Pe = YP.userContextManager.peekCurrentUserContext()) || void 0 === Pe ? void 0 : Pe.getMetricsCookies()) && void 0 !== ee ? ee : null;
          return tP - (null === Ne ? 4096 : sP(Ne) + 512)
        }(),
        Ne = ee;
      for (const Me of lP) {
        if (sP(Ne) <= Pe) break;
        const ee = {
          ...Ne.context
        };
        delete ee[Me], Ne = {
          ...Ne,
          context: ee
        }
      }
      return Ne
    }
    var xP = Ne(760),
      RP = Ne(437),
      LP = Ne(1995),
      mP = Ne(2351),
      hP = Ne(6084),
      uP = Ne(2488),
      HP = Ne(1818),
      XP = Ne(1244),
      dP = Ne(1590);
    async function VP(ee, Pe) {
      let Ne;
      const Me = new Promise((ee => {
        Ne = setTimeout((() => {
          ee(!1)
        }), Pe)
      }));
      try {
        return await Promise.race([ee.then((() => !0)), Me])
      } finally {
        clearTimeout(Ne)
      }
    }
    var FP = Ne(1235),
      SP = Ne(1820),
      ZP = Ne(1955);

    function jP(ee, Pe) {
      const Ne = 10 ** Pe;
      return Math.round(ee * Ne) / Ne
    }

    function KP(ee, Pe) {
      return `${jP(ee,1)}x${jP(Pe,1)}`
    }

    function zP(ee, Pe, Ne, Me) {
      return `${KP(ee,Pe)}+${jP(Ne,1)}+${jP(Me,1)}`
    }

    function WP() {
      var ee, Pe;
      const Ne = [`inner ${KP(window.innerWidth,window.innerHeight)}`, `screen ${KP(window.screen.width,window.screen.height)}`],
        Me = window.visualViewport;
      Me && Ne.push(`visual ${zP(Me.width,Me.height,Me.offsetLeft,Me.offsetTop)}@${jP(Me.scale,2)}`), Ne.push(`dpr ${jP(window.devicePixelRatio,2)}`, "fullscreen " + ((0, ZP.u)() ? "yes" : "no"));
      const qe = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.type;
      qe && Ne.push(`orientation ${qe}`);
      const ye = null !== (Pe = document.getElementById("wasm-game-canvas")) && void 0 !== Pe ? Pe : document.getElementById("noa-canvas");
      if (ye) {
        const ee = ye.getBoundingClientRect(),
          Pe = "hidden" === getComputedStyle(ye).visibility ? " hidden" : "";
        Ne.push(`canvas ${zP(ee.width,ee.height,ee.left,ee.top)}${Pe}`)
      } else Ne.push("canvas none");
      return Ne.join(" ")
    }
    let kP = null;
    var DP = Ne(2451);
    async function JP(ee) {
      const Pe = eP,
        Me = (0, XP.f)(),
        qe = {
          build: "" === Me ? String(xP.b) : `${xP.b}+${Me}`,
          client: uP.r.client,
          site: de.siteUsed,
          userAgent: navigator.userAgent.slice(0, Pe.userAgentLength),
          language: dP.h.get().getCurrentLanguageCode()
        },
        ye = (0, FP.peekVisitSessionId)();
      null !== ye && (qe.visitSessionId = ye);
      const Ye = (0, LP.e)().route.slice(0, Pe.routeLength);
      "" !== Ye && (qe.route = Ye), qe.viewport = function() {
        var ee;
        return null !== (ee = kP) && void 0 !== ee ? ee : WP()
      }().slice(0, Pe.stringLength);
      const te = (0, hP.e)();
      null !== te && (qe.replayRecordingId = te);
      const le = mP.appBridge.appHello;
      if (le) {
        qe.app = {
          platform: le.platform
        };
        const ee = [le.appVersion, "" === le.build ? "" : `(${le.build})`].filter(Boolean).join(" ");
        "" !== ee && (qe.app.version = ee.slice(0, Pe.stringLength))
      }
      const se = (0, SP.n)();
      null !== se.renderBackend && (qe.renderBackend = se.renderBackend.slice(0, Pe.stringLength));
      const Qe = (0, HP.e)();
      if (null !== Qe.gameNameWithVariation) {
        qe.game = Qe.gameNameWithVariation, null !== Qe.lobbyName && (qe.lobby = (0, RP.z)(Qe.lobbyName) ? String(Qe.lobbyName) : "private");
        const ee = function(ee) {
          if (null !== ee) try {
            return new URL(ee).host || void 0
          } catch {
            return
          }
        }(Qe.websocketUrl);
        void 0 !== ee && (qe.serverId = ee.slice(0, Pe.stringLength)), null !== se.fps && (qe.fps = Math.round(10 * se.fps) / 10), null !== se.pingMs && (qe.pingMs = Math.round(se.pingMs))
      } else void 0 !== ee && "" !== ee && (qe.game = ee.slice(0, Pe.stringLength));
      const xe = function() {
        const ee = eP.recentErrorFieldLength;
        return (0, DP.m)().slice(-eP.recentErrors).map((Pe => {
          let {
            atMs: Ne,
            kind: Me,
            code: qe,
            message: ye,
            fingerprint: Ye
          } = Pe;
          const te = {
            atMs: Math.round(Ne),
            kind: Me.slice(0, ee),
            code: qe.slice(0, ee),
            message: ye
          };
          return null !== Ye && (te.fingerprint = Ye), te
        }))
      }();
      xe.length > 0 && (qe.recentErrors = xe);
      const Re = await async function() {
        let ee;
        return await VP((async () => {
          const Pe = await Ne.e(39).then((() => Ne(10338)));
          await VP(Pe.clientHintsRead, 300), ee = Pe.debugDeviceLines().slice(0, eP.deviceLines).map((ee => ee.slice(0, eP.deviceLineLength)))
        })().catch((ee => {
          console.warn("The player report's device lines didn't load", ee)
        })), 1500), ee
      }();
      return void 0 !== Re && (qe.deviceLines = Re), qe
    }
    var vP = Ne(1005),
      pP = Ne(1775);
    let AP = null,
      nP = null,
      UP = !1,
      wP = null,
      EP = 0;
    const TP = new Set;

    function oP() {
      var ee;
      return !0 === (null !== (ee = AP) && void 0 !== ee ? ee : nP) && !UP
    }

    function gP() {
      for (const Pe of [...TP]) try {
        Pe()
      } catch (ee) {
        console.warn("A player report listener threw", ee)
      }
    }

    function GP() {
      return null !== wP || null !== AP || performance.now() < EP || (wP = (0, pP.k)(vP.D).catch((ee => (console.warn("The player reports flag couldn't be read", ee), null))).then((ee => {
        wP = null;
        const Pe = oP();
        var Ne;
        null === ee || ee.Ax ? (EP = performance.now() + 6e4, nP = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.on) && void 0 !== Ne ? Ne : null) : AP = ee.on, oP() !== Pe && gP()
      }))), oP()
    }

    function rP(ee) {
      const {
        maxAttachments: Pe,
        contentTypes: Ne
      } = function(ee) {
        return ee ? {
          maxAttachments: 2,
          contentTypes: ae
        } : {
          maxAttachments: 5,
          contentTypes: be
        }
      }(ee);
      return {
        maxFiles: Pe,
        contentTypes: Ne,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function BP() {
      return rP(function() {
        var ee;
        const Pe = null === (ee = YP.userContextManager.peekCurrentUserContext()) || void 0 === ee ? void 0 : ee.signedInAccountId();
        return void 0 === Pe || null === Pe
      }())
    }

    function CP(ee, Pe) {
      let {
        kind: Ne,
        category: Me,
        severity: qe,
        text: ye,
        files: Ye
      } = ee;
      if (!(Ne in Oe)) return "invalid";
      if (!Oe[Ne].includes(Me)) return "badCategory";
      if (! function(ee, Pe) {
          return void 0 === Pe || null === Pe ? "bug" !== ee : ce.includes(Pe)
        }(Ne, qe)) return "badSeverity";
      if (ye.length < Pe.minTextLength) return "textTooShort";
      if (ye.length > Pe.maxTextLength) return "textTooLong";
      if (Ye.length > Pe.maxFiles) return "tooManyAttachments";
      for (const te of Ye) {
        if (!Pe.contentTypes.includes(te.type)) return "attachmentTypeNotAllowed";
        if (te.size < 1) return "invalid";
        if (te.size > Pe.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function fP(ee, Pe) {
      const Ne = new Set,
        Me = new Set;
      return await Promise.all(ee.map((async ee => {
        const qe = Pe[ee.index];
        void 0 === qe || Me.has(ee.index) || (Me.add(ee.index), await async function(ee, Pe) {
          try {
            const Ne = await fetch(ee.uploadUrl, {
                method: "PUT",
                headers: ee.headers,
                body: Pe,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, qP.x)(NP.r + (0, NP.v)(Pe.size))
              }),
              Me = Ne.ok || 412 === Ne.status;
            return Me || console.warn(`A player report attachment's upload was answered ${Ne.status}`), Me
          } catch (Ne) {
            return console.warn("A player report attachment didn't upload", Ne instanceof Error ? Ne.name : ""), !1
          }
        }(ee, qe) && Ne.add(ee.index))
      }))), Pe.flatMap(((ee, Pe) => Ne.has(Pe) ? [] : [Pe]))
    }

    function IP(ee) {
      if (!(ee instanceof MP.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ee.httpCode) {
        const Pe = ee.responseBody,
          Ne = function(ee) {
            return "string" === typeof ee && PP.includes(ee)
          }(null === Pe || void 0 === Pe ? void 0 : Pe.reason) ? Pe.reason : "invalid";
        return "disabled" === Ne ? (function() {
          const ee = oP();
          UP = !0, ee && gP()
        }(), {
          ok: !1,
          reason: Ne
        }) : "rateLimited" === Ne ? {
          ok: !1,
          reason: Ne
        } : {
          ok: !1,
          reason: "refused",
          refusal: Ne
        }
      }
      return 429 === ee.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ee.httpCode || 400 === ee.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function iP(ee) {
      return (0, YP.postJsonWithMetricsCookiesAndJsonResponse)(`${yP.clientSideServerUrls.indexUrl}/index/player-report/submit`, ee, {
        retries: 0
      })
    }
    async function OP(ee) {
      try {
        if (!1 === AP || UP) return {
          ok: !1,
          reason: "disabled"
        };
        const Ne = {
            ...ee,
            text: ee.text.trim(),
            files: [...ee.files]
          },
          Me = CP(Ne, BP());
        if (null !== Me) return {
          ok: !1,
          reason: "refused",
          refusal: Me
        };
        const qe = Ne.files.map((ee => ({
            contentType: ee.type,
            byteLength: ee.size
          }))),
          ye = await JP(Ne.game).catch((ee => (console.warn("A player report's context couldn't be read", ee), {}))),
          Ye = {
            kind: Ne.kind,
            category: Ne.category,
            text: Ne.text,
            attachments: qe,
            context: ye
          };
        let te;
        void 0 !== Ne.severity && (Ye.severity = Ne.severity);
        try {
          te = await async function(ee) {
            const Pe = QP(ee);
            try {
              return await iP(Pe)
            } catch (Ne) {
              const Me = QP(ee, 0);
              if (!(Ne instanceof MP.b) || 413 !== Ne.httpCode || JSON.stringify(Me) === JSON.stringify(Pe)) throw Ne;
              return await iP(Me)
            }
          }(Ye)
        } catch (Pe) {
          return IP(Pe)
        }
        const le = !0 === te.attachmentsRefused,
          se = le ? [] : await fP(Array.isArray(te.uploads) ? te.uploads : [], Ne.files);
        return {
          ok: !0,
          reportId: String(te.reportId),
          attachmentsFailed: se.length,
          attachmentsRefused: le
        }
      } catch (Ne) {
        return console.warn("A player report couldn't be sent", Ne instanceof Error ? Ne.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function cP() {
      const [ee, Pe] = (0, Me.useState)(GP);
      return (0, Me.useEffect)((() => {
        const ee = () => {
          Pe(GP())
        };
        return ee(), Ne = ee, TP.add(Ne), () => {
          TP.delete(Ne)
        };
        var Ne
      }), []), ee
    }
    var aP = Ne(38667),
      bP = Ne(38675),
      eN = Ne(1974),
      PN = Ne(1874),
      NN = Ne(1982),
      MN = Ne(2327),
      qN = Ne(10286),
      yN = Ne(38716),
      YN = Ne(4497),
      tN = Ne(1411);

    function lN(ee) {
      let {
        setApplySettingsCallback: Pe
      } = ee;
      const {
        clientEscMenuOptions: Ne
      } = (0, Le.m)(["clientEscMenuOptions"]), [qe, ye] = (0, Me.useState)(!1), [Ye, te] = (0, Me.useState)(!1), [le, se] = (0, Me.useState)(6400), [Qe, xe] = (0, Me.useState)(3600), [Re, me] = (0, Me.useState)(!1), [he, ue] = (0, Me.useState)(!1);

      function He(ee) {
        const Pe = "screenshot" === ee ? te : ye;
        Pe(!0);
        const Ne = Re ? "normals" : he ? "depth" : null;
        yN.devTools.downloadScene(ee, {
          width: le,
          height: Qe,
          colouring: Ne
        }).catch((ee => {
          console.error("Couldn't download the scene", ee)
        })).finally((() => {
          Pe(!1)
        }))
      }
      return (0, tN.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, tN.jsx)(eN.e, {
            onClick: YN.d,
            children: "Open Console"
          })]
        }), (0, tN.jsx)(qN.d, {
          label: "Disable Ambient Occlusion",
          checked: Ne.disableAmbientOcclusion,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ee
            }), Pe(qN.m)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), yN.devTools.supports("ambientLight") && (0, tN.jsx)(qN.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Ne.ambientLightIntensity,
          onChange: ee => {
            yN.devTools.setAmbientLightIntensity(ee).then((() => {
              Le.d.setClientEscMenuOptions({
                ambientLightIntensity: ee
              })
            })).catch((ee => {
              console.error("Couldn't set the ambient light", ee)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), yN.devTools.supports("weaponRaycasts") && (0, tN.jsx)(qN.d, {
          label: "Show Weapon Raycasts",
          checked: Ne.showWeaponRaycasts,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              showWeaponRaycasts: ee
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, tN.jsx)(qN.d, {
          label: "Hide Nametags",
          checked: Ne.hideNametags,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              hideNametags: ee
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), yN.devTools.supports("sceneDownload") && (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.d, {
            label: "Apply normal-based coloring",
            checked: Re,
            onClick: ee => {
              me(ee), ee && ue(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, tN.jsx)(qN.d, {
            label: "Apply depth-based coloring",
            checked: he,
            onClick: ee => {
              ue(ee), ee && me(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, tN.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, tN.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, tN.jsx)(MN.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ee, Pe) => {
                const Ne = parseInt(ee) || 6400;
                se(Ne)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: le.toString()
            }), (0, tN.jsx)("span", {
              children: "X"
            }), (0, tN.jsx)(MN.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ee, Pe) => {
                const Ne = parseInt(ee) || 3600;
                xe(Ne)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Qe.toString()
            }), (0, tN.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, tN.jsxs)(eN.e, {
                onClick: () => {
                  He("screenshot")
                },
                disabled: Ye,
                children: [Ye && (0, tN.jsx)(NN.b, {}), "Download Screenshot"]
              }), (0, tN.jsxs)(eN.e, {
                onClick: () => {
                  He("glb")
                },
                disabled: qe,
                children: [qe && (0, tN.jsx)(NN.b, {}), "Download GLB"]
              })]
            })]
          }), (0, tN.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var sN = Ne(3982),
      QN = Ne(5718),
      xN = Ne(38726),
      RN = Ne(4850),
      LN = Ne(4866),
      mN = Ne(2028),
      hN = Ne(783),
      uN = Ne(2855),
      HN = Ne(3002),
      XN = Ne(38733),
      dN = Ne(2006),
      VN = Ne(459),
      FN = Ne(722),
      SN = Ne(4155),
      ZN = Ne(2784),
      jN = Ne(6806),
      KN = Ne(1568),
      zN = Ne(4690),
      WN = Ne(1834),
      kN = Ne(4620),
      DN = Ne(5087);

    function JN(ee) {
      let {
        preview: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), Me = (0, DN.k)(Pe, "store:retiredRankRefundText"), qe = Pe.premiumCurrency.toLocaleString();
      return (0, tN.jsx)(tN.Fragment, {
        children: Ne("store:retiredRankRefundText", {
          time: Me,
          amount: qe,
          superFriendLimit: (0, KN.d)([FN.q.rank]),
          friendLimit: (0, KN.d)([])
        })
      })
    }

    function vN(ee, Pe) {
      WN.NotificationProvider.showAlertPopup({
        title: ee,
        textOpts: Pe,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function pN(ee, Pe, Ne) {
      const Me = Pe instanceof MP.b ? Pe.errorMessageForUser : null;
      null === Me && console.error(`Retired rank refund: ${ee} failed:`, Pe), vN(null !== Me && void 0 !== Me ? Me : Ne)
    }

    function AN(ee) {
      let {
        className: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), [qe, ye] = (0, Me.useState)(!1);
      return (0, tN.jsx)(eN.i, {
        className: Pe,
        loading: qe,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          ye(!0), async function() {
            let ee;
            try {
              ee = await (0, zN.k)()
            } catch (Pe) {
              return void pN("loading the preview", Pe, "store:rankCheckFailed")
            }
            if (!0 === await WN.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, tN.jsx)(JN, {
                  preview: ee
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ee = await (0, zN.m)();
              (await YP.userContextManager.getCurrentUserContext()).setRanks(ee.ranks), kN.premiumCurrencyWalletStore.refresh(), vN("store:retiredRankRefunded", {
                title: {
                  amount: ee.premiumCurrency.toLocaleString()
                }
              })
            } catch (Pe) {
              pN("refunding", Pe, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            ye(!1)
          }))
        },
        children: Ne("store:retiredRankRefund")
      })
    }
    var nN = Ne(4714),
      UN = Ne(6798),
      wN = Ne(6800);
    var EN = Ne(6677),
      TN = Ne(4857),
      oN = Ne(10058);
    var gN = Ne(10081);

    function GN(ee) {
      let {
        className: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), Me = function() {
        const {
          userContext: ee
        } = (0, ye.d)(), {
          superRankInfo: Pe
        } = ee, Ne = (0, VN.uc)(Pe) ? Pe.tier : null, Me = null === Ne ? null : (0, FN.k)(Ne), qe = null === Me ? null : {
          entitlementId: Me,
          placementId: (0, SN.s)(FN.g.id).placementId
        }, Ye = (0, oN.e)(qe, null !== Ne || ee.ranksMayChange);
        return {
          ...Ye,
          tierId: null === Ye.subscription ? null : Ne
        }
      }();
      return (0, tN.jsx)(gN.c, {
        management: Me,
        name: null === Me.tierId ? "" : Ne((0, SN.s)(Me.tierId).nameKey),
        className: Pe
      })
    }
    var rN = Ne(3235),
      BN = Ne(4657),
      CN = Ne(2742),
      fN = Ne(4728),
      IN = Ne(4628),
      iN = Ne(2212),
      ON = Ne(4772),
      cN = Ne(10064),
      aN = Ne(10070);

    function bN(ee) {
      const {
        t: Pe,
        selectedLanguage: Ne
      } = (0, se.D)(), {
        userContext: qe
      } = (0, ye.d)(), {
        superRankInfo: Ye
      } = qe, te = (0, CN.usePurchasesAllowed)(), le = ee && ((0, VN.uc)(Ye) || qe.ranksMayChange) && te, {
        accountId: Qe,
        data: xe
      } = (0, IN.i)(ON.d, le);
      if ((0, Me.useEffect)((() => {
          if (le) return ON.d.watchAccount(), ON.d.refreshOnPush(iN.d, "billing")
        }), [le]), !le || !(0, VN.uc)(Ye) || null === xe || Qe !== qe.whamm) return null;
      const Re = (0, FN.k)(Ye.tier),
        Le = null === Re ? null : (0, aN.b)(xe, Re, Date.now());
      if (null === Le) return null;
      const me = Le.renews ? "store:renewsOn" : "store:endsOn",
        he = (0, se.g)(Ne.code, me, Le.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        ue = (0, CN.getBillingStore)(),
        He = null !== ue && (0, fN.g)(ue) ? (0, cN.h)(xe, ue) : null;
      return {
        text: Pe(me, {
          date: he
        }),
        manageUrl: He
      }
    }
    var eM = Ne(5206),
      PM = Ne(5274),
      NM = Ne(1373),
      MM = Ne.n(NM);

    function qM(ee) {
      let {
        subscribable: Pe,
        days: Ne,
        price: qe,
        buying: ye,
        onBuyDays: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), [le, Qe] = (0, Me.useState)(CN.subscriptionsSold), xe = (0, eM.e)(Pe && le), Re = Pe && le && !xe;
      return (0, tN.jsxs)(tN.Fragment, {
        children: [Pe && (0, tN.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, tN.jsx)(PM.c, {
            onOfferedChange: Qe,
            source: "accountSettings"
          })
        }), Re && (0, tN.jsx)(eM.b, {
          days: Ne,
          price: qe,
          disabled: ye,
          onClick: Ye
        }), !Re && (0, tN.jsxs)(eN.m, {
          className: MM()("AccountSettingsHyperRankProlong", {
            GemSalientB: xe
          }),
          loading: ye,
          onClick: Ye,
          children: [(0, tN.jsx)(SN.l, {}), te("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Ne,
            price: qe
          })]
        })]
      })
    }
    var yM = Ne(1623),
      YM = Ne(38744),
      tM = Ne(5650),
      lM = Ne(4214);

    function sM() {
      const {
        t: ee
      } = (0, se.D)(), {
        data: Pe,
        failed: Ne
      } = (0, IN.i)(tM.c, !0);
      return 0 === (null === Pe || void 0 === Pe ? void 0 : Pe.length) || null === Pe && !Ne ? null : (0, tN.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, tN.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ee("paymentHistory:title")
        }), null === Pe && Ne && (0, tN.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ee("paymentHistory:loadFailed")
        }), null !== Pe && (0, tN.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Pe.map((Pe => (0, tN.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, tN.jsx)(lM.d, {
              entry: Pe
            }), (0, tN.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, tN.jsx)("div", {
                children: (0, lM.j)(ee, Pe)
              }), (0, tN.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(Pe.at).toLocaleDateString(), "number" === typeof Pe.orderId && ` \xb7 ${ee("paymentHistory:order",{orderId:Pe.orderId})}`]
              })]
            })]
          }, (0, tM.b)(Pe))))
        })]
      })
    }
    var QM = Ne(2770),
      xM = Ne(10040),
      RM = Ne(10047),
      LM = Ne(10095),
      mM = Ne(3193),
      hM = Ne(10077),
      uM = Ne(5013),
      HM = Ne(4217),
      XM = Ne(10087);

    function dM() {
      return QM.h ? (0, tN.jsx)(VM, {}) : null
    }

    function VM() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), {
        data: Ne,
        failed: Me
      } = (0, xM.h)(), qe = (0, oN.e)(RM.h, !0), ye = null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.active) && void 0 !== ee ? ee : [], Ye = null !== Ne && (Ne.ownedCores > 0 || ye.length > 0) || null !== qe.subscription && (null !== Ne || Me), te = null !== Ne && qe.loaded && !Ye, le = (0, XM.i)(te);
      return Ye || null !== le ? (0, tN.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, tN.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, tN.jsx)(HM.c, {}), Pe("memberCores:planName"), null !== Ne && Ne.ownedCores > 0 && (0, tN.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Pe("memberCores:freeCount", {
              free: String(Ne.freeCores),
              owned: String(Ne.ownedCores)
            }), ")"]
          })]
        }), null !== le && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)("div", {
            className: "SettingNote",
            children: Pe("memberCores:getNote")
          }), (0, tN.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, tN.jsxs)(eN.m, {
              className: "AccountSettingsMemberCoresAction",
              to: mM.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: me.d,
              children: [(0, tN.jsx)(HM.c, {}), Pe("memberCores:fromMonthly", {
                price: (0, uM.g)(le.smallestPlan)
              })]
            })
          })]
        }), Ye && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(hM.b, {
            management: qe,
            backsMemberships: null === Ne || ye.length > 0
          }), null === Ne && (0, tN.jsx)("div", {
            className: "SettingNote",
            children: Pe("memberCores:loadFailed")
          }), ye.length > 0 && (0, tN.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, xM.f)(Ne, qe) && (0, tN.jsx)("div", {
              className: "SettingNote",
              children: Pe("memberCores:coresEnded")
            }), ye.map((ee => (0, tN.jsx)(LM.e, {
              delegation: ee,
              compact: !0
            }, ee.delegationId)))]
          }), (0, tN.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, tN.jsx)(eN.i, {
              className: "AccountSettingsMemberCoresAction",
              to: mM.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: me.d,
              children: Pe("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var FM = Ne(3005),
      SM = Ne(38753),
      ZM = Ne(38758);

    function jM() {
      WN.NotificationProvider.showCustomPopup({
        body: ee => (0, tN.jsx)(ZM.c, {
          initialCode: null,
          onSpend: () => {
            ee(), (0, rN.o)({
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

    function KM() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, SM.h)() ? (0, tN.jsxs)("div", {
        className: "SettingBox",
        children: [(0, tN.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ee("giftCardRedeem:settingsLabel")
        }), (0, tN.jsx)(FM.d, {
          onClick: jM,
          children: ee("giftCardRedeem:link")
        })]
      }) : null
    }
    var zM = Ne(5290),
      WM = Ne(1583),
      kM = Ne(1609),
      DM = Ne(7303),
      JM = Ne(1136),
      vM = Ne(1802),
      pM = Ne(3036),
      AM = Ne(4416);
    const nM = {
      appStore: {
        name: cN.k.appStore,
        ...He.Vb.appStore
      },
      googlePlay: {
        name: cN.k.googlePlay,
        ...He.Vb.googlePlay
      },
      discord: {
        name: cN.k.discord,
        ...He.Vb.discord
      }
    };

    function UM(ee) {
      let {
        warnings: Pe,
        subscriptions: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Pe.map((ee => (0, tN.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: Me(ee)
        }, ee))), null === Ne && (0, tN.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Me("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Ne && Ne.length > 0 && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Me("auth:deleteAccountStoreSubscriptions")
          }), (0, tN.jsx)(AM.c, {
            className: "DeleteAccountSubtitleLinks",
            links: Ne.map((ee => {
              let {
                store: Pe,
                managementUrl: Ne
              } = ee;
              return {
                ...nM[Pe],
                url: Ne
              }
            }))
          })]
        })]
      })
    }

    function wM(ee) {
      let {
        deletion: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, se.D)(), qe = ee => null === ee ? "" : (0, se.g)(Me.code, Pe.message, ee, {
        dateStyle: "medium"
      });
      return (0, tN.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Ne(Pe.message, {
          date: qe(Pe.erasesAt),
          until: qe(Pe.keptUntil),
          reviewDate: qe(Pe.reviewAt)
        }), (0, tN.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Ne("auth:accountDeletionFooter")
        })]
      })
    }
    var EM = Ne(7321);

    function TM() {
      const {
        userContext: ee,
        isUserContextUpdating: Pe
      } = (0, ye.d)(), {
        t: Ne
      } = (0, se.D)(), [qe, Ye] = (0, Me.useState)(!1), [te, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(null), me = (0, pM.d)(), he = Pe || qe, ue = qe || Pe && (null === xe || void 0 === xe ? void 0 : xe.account) === ee.whamm;
      return (0, tN.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, tN.jsxs)(FM.d, {
          onClick: async function() {
            if (!qe) {
              Ye(!0);
              try {
                const Pe = await async function() {
                  const [Pe, Me] = await Promise.all([(0, cN.d)(), gM(ee)]);
                  if (!me.current) return WM.e.ok();
                  const qe = (0, kM.d)(ee.getPlayerName(), !le.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await WN.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: qe
                        }
                      },
                      subtitle: (0, tN.jsx)(UM, {
                        warnings: oM(ee.hasLogin(), Me),
                        subscriptions: Pe
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: Me ? Ne("auth:deleteAccountTypedConfirm", {
                        playerName: qe
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return WM.e.ok();
                  const ye = await (0, YP.postJsonWithMetricsCookiesAndJsonResponse)(`${yP.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Le.d.get("gameState")
                  }, {
                    retries: 3
                  }, ee.getMetricsCookies());
                  if (ye.error) return WM.e.error(ye.error);
                  const {
                    deletion: Ye
                  } = ye;
                  return await WN.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, tN.jsx)(wM, {
                      deletion: Ye
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, de.isDiscordClient)() && (0, vM.v)("User deleted their account"), EM.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Re({
                    account: ee.whamm
                  }), (0, DM.f)(ee.whamm, {
                    keepStoredGuest: !0
                  }), WM.e.ok()
                }(), Me = Pe.isError() ? Pe.asError().message : null;
                Qe(Me)
              } catch (Pe) {
                console.error("Failed to delete account:", Pe), Qe(Ne("auth:genericDeleteAccountError"))
              }
              Ye(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: he,
          children: [Ne("auth:deleteAccount"), ue ? (0, tN.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, tN.jsx)(NN.b, {})
          }) : (0, tN.jsx)(PN.b, {
            name: "arrow-up-right-from-square"
          })]
        }), te && (0, tN.jsx)("div", {
          className: "DeleteAccountError",
          children: te
        })]
      })
    }

    function oM(ee, Pe) {
      const Ne = ee ? ["auth:deleteAccountPromptWarning"] : [Pe ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, de.isDiscordClient)() ? [...Ne, "auth:discordActivityKickWarning"] : Ne
    }
    async function gM(ee) {
      try {
        const {
          accountCreatedAt: Pe
        } = await (0, JM.m)(dN.c.getPlayerProfile(ee, {
          lowerCaseName: ee.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Pe && Date.now() - Pe >= 7 * VN.i
      } catch (Pe) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Pe), !0
      }
    }
    var GM = Ne(5402),
      rM = Ne(6639),
      BM = Ne(6636);

    function CM() {
      const {
        t: ee
      } = (0, se.D)(), {
        data: Pe,
        failed: Ne
      } = (0, IN.i)(GM.c, !0), Me = null === Pe ? null : (0, GM.d)(Pe);
      return (0, tN.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, tN.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ee("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Me && !Ne && (0, tN.jsx)(NN.b, {}), null === Me && Ne && (0, tN.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [ee("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, tN.jsx)(eN.e, {
            className: "SmallTextLight",
            onClick: () => {
              GM.c.refresh()
            },
            children: ee("general:tryAgain")
          })]
        }), 0 === (null === Me || void 0 === Me ? void 0 : Me.length) && (0, tN.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: ee("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Me && Me.length > 0 && (0, tN.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Me.map((Pe => {
            let {
              name: Ne,
              exclusion: Me
            } = Pe;
            const qe = BM.i[Me];
            return (0, tN.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, tN.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Ne
              }), (0, tN.jsx)(eN.i, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, rM.f)(qe, Ne, {
                    chatMessage: null
                  })
                },
                children: ee(BM.m[qe].text)
              })]
            }, Ne)
          }))
        })]
      })
    }
    const fM = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        inGame: Ne
      } = ee;
      const {
        t: qe,
        selectedLanguage: Ye
      } = (0, se.D)(), {
        hideSocialLocationFrom: te
      } = (0, Le.m)(["hideSocialLocationFrom"]), Qe = (0, CN.usePurchasesAllowed)(), xe = (0, zM.k)();
      (0, TN.h)();
      const Re = (0, sN.d)(),
        {
          userContext: he,
          isUserContextUpdating: ue
        } = (0, ye.d)(),
        He = (0, VN.cc)((0, se.s)(Ye.code, "general:timeLeft"), he.superRankInfo),
        Xe = null === (Pe = bN(!0)) || void 0 === Pe ? void 0 : Pe.text,
        de = Date.now(),
        Ve = (0, ZN.k)(de),
        Fe = (0, SN.A)(de),
        Se = (0, ZN.g)(de),
        Ze = (0, SN.s)(Ve.id),
        {
          purchasing: je,
          error: Ke,
          purchase: ze
        } = (0, RN.d)(LN.c),
        We = Se && (0, tN.jsxs)(eN.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, BN.d)({
              productId: Fe.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, tN.jsx)(SN.l, {}), qe(Ze.giftKey)]
        }),
        ke = (0, SN.p)(he.getPlayerRanks(), de),
        De = (0, SN.v)(he.superRankInfo, de),
        Je = function() {
          var ee;
          return (0, nN.d)(vP.R, (null !== (ee = (0, wN.g)()) && void 0 !== ee ? ee : UN.l).settingsLine)
        }(),
        ve = (0, EN.e)(null !== De && void 0 !== De ? De : de, "superRankEnds:settingsLine"),
        pe = Ve.id !== FN.q.id || (0, VN.uc)(he.superRankInfo),
        Ae = pe && !ke && (0, VN.uc)(he.superRankInfo) ? he.superRankInfo : null,
        Ue = He ? qe("general:timeLeft", {
          time: He
        }) : !(pe && Qe) && Xe,
        [we, Ee] = (0, Me.useState)(!1),
        Te = (0, Me.useRef)(null);
      (0, QN.c)(Te, Ne);
      const oe = (0, uN.h)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        ge = he !== YP.NULL_USER_CONTEXT && !he.isLoggedIn() && 0 !== (null === oe || void 0 === oe ? void 0 : oe.length),
        [Ge, re] = (0, Me.useState)([]),
        [Be, Ce] = (0, Me.useState)(!1),
        fe = he.playerHasRank("youtuber"),
        Ie = (0, Me.useCallback)((() => dN.c.getPlayerProfile(he, {
          lowerCaseName: he.getPlayerName().toLowerCase()
        }).then((ee => {
          re(ee.socialLinks)
        })).catch((ee => {
          console.error("Failed to refresh social links", ee)
        }))), [he]);
      (0, Me.useEffect)((() => {
        const ee = setInterval(Re, 1e3);
        return () => {
          clearInterval(ee)
        }
      }), [Re]), (0, Me.useEffect)((() => {
        if (!fe || ue) return;
        let ee = !1;
        return Ce(!0), re([]), dN.c.getPlayerProfile(he, {
          lowerCaseName: he.getPlayerName().toLowerCase()
        }).then((Pe => {
          ee || re(Pe.socialLinks)
        })).catch((ee => {
          console.error("Failed to load social links", ee)
        })).finally((() => {
          ee || Ce(!1)
        })), () => {
          ee = !0
        }
      }), [fe, ue, he]);
      const ie = (0, tN.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [qe("homePage:discordNamePopupTitle"), (0, tN.jsxs)(mN.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, hN.j)({
            name: he.getPlayerName()
          }),
          onClick: Ne ? void 0 : () => {
            me.h.close()
          },
          children: [(0, tN.jsx)(PN.b, {
            name: "arrow-up-right-from-square"
          }), " ", qe(Ne ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Ne && (0, tN.jsx)(yM.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: qe("settingsMenu:accountSettingsInGameWarning")
        }), Ne && (0, tN.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: ie
        }), (0, tN.jsxs)("div", {
          ref: Te,
          className: MM()("AccountSettingsLockable", {
            AccountSettingsLocked: Ne
          }),
          "data-pad-ignore": Ne || void 0,
          children: [(0, tN.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!Ne && ie, (0, tN.jsx)(XN.b, {})]
          }), (0, tN.jsx)(qN.d, {
            label: (() => {
              if ((0, KN.n)(te)) {
                const ee = (0, se.s)(Ye.code, "general:timeLeft"),
                  Pe = (0, VN.db)(ee, Date.now(), te + KN.m);
                return `${qe("settingsMenu:hideSocialLocation")} (${qe("general:timeLeft",{time:Pe})})`
              }
              return qe("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ee = !(0, KN.n)(te);
              (0, ne.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ee ? "on" : "off"
              }), Ee(!0), dN.c.setHideSocialLocation(he, ee).then((() => {
                Le.d.set({
                  hideSocialLocationFrom: ee ? Date.now() : null
                })
              })).finally((() => {
                Ee(!1)
              }))
            },
            checked: (0, KN.n)(te),
            disabled: we
          }), fe && (0, tN.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, tN.jsx)("div", {
              className: "AccountSettingsLabel",
              children: qe("settingsMenu:socialLinks")
            }), Be && (0, tN.jsx)(NN.b, {}), !Be && (0, tN.jsx)(YM.b, {
              socialLinks: Ge,
              editable: !0,
              userContext: he,
              onLinksUpdated: Ie
            })]
          }), (0, tN.jsxs)("div", {
            className: "SettingBox",
            children: [(0, tN.jsx)("div", {
              className: "AccountSettingsLabel",
              children: qe(ge ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, tN.jsx)(HN.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, xN.f)(he) && (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, tN.jsx)(xN.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, tN.jsx)(TM, {})]
          }), null !== Ae && (0, tN.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, tN.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, tN.jsx)(SN.h, {
                tierId: Ae.tier
              })
            }), (0, tN.jsx)(GN, {})]
          }), !ke && Qe && (0, tN.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, tN.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, tN.jsx)(SN.h, {
                tierId: Ve.id
              })
            }), null !== De && (0, tN.jsx)(jN.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: De,
              timeLeft: Je ? ve : void 0
            }), (0, tN.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, tN.jsxs)(eN.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, rN.o)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, tN.jsx)(SN.l, {}), qe(null !== De ? "store:upgradeToHyperRank" : Ze.getKey)]
              }), null !== De && (0, tN.jsx)(AN, {
                className: "AccountSettingsHyperRankProlong"
              }), We]
            }), (0, tN.jsx)(zM.d, {
              ...xe
            })]
          }), ke && (0, tN.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, tN.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, tN.jsx)(SN.h, {
                tierId: Ve.id
              }), Ue && (0, tN.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", Ue, ")"]
              })]
            }), pe && (0, tN.jsx)(GN, {}), Qe && Se && (0, tN.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, VN.uc)(he.superRankInfo) && (0, tN.jsx)(qM, {
                subscribable: Ve.id === FN.g.id,
                days: Fe.product.days,
                price: Fe.price,
                buying: je,
                onBuyDays: () => {
                  ze(Fe.id, "accountSettings")
                }
              }), We]
            }), Ke && (0, tN.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: qe(Ke)
            }), (0, tN.jsx)(zM.d, {
              ...xe
            })]
          }), (0, tN.jsx)(dM, {}), (0, tN.jsx)(KM, {}), (0, tN.jsx)(sM, {}), le.featureFlags.useSocialFeatures && (0, tN.jsx)(CM, {})]
        })]
      })
    }));
    var IM = Ne(38777),
      iM = Ne(5255),
      OM = Ne(38792),
      cM = Ne(2705),
      aM = Ne(12894),
      bM = Ne(38795);

    function eq() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, cM.m)("localPlayerAlive") ? (0, tN.jsx)(aM.b, {
        icon: "camera-alt",
        title: ee("screenshotMode:title"),
        sub: ee("screenshotMode:entrySub"),
        onClick: bM.d
      }) : null
    }
    var Pq = Ne(38809),
      Nq = Ne(6776),
      Mq = Ne(4525);

    function qq() {
      const {
        state: ee
      } = (0, Nq.B)();
      return (0, Mq.i)() && (0, Nq.j)(ee) ? (0, tN.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, tN.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, tN.jsx)(eN.e, {
          onClick: () => {
            var ee, Pe;
            me.h.close();
            (null !== (ee = null === (Pe = (0, Mq.p)()) || void 0 === Pe ? void 0 : Pe.changePicks) && void 0 !== ee ? ee : Nq.n)()
          },
          children: "Change"
        })]
      }) : null
    }
    const yq = [.8, .9, 1, 1.1, 1.25];

    function Yq(ee, Pe) {
      if (null !== ee && "site" !== ee) return Pe("disableChat" === ee ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const tq = (0, Me.memo)((function(ee) {
      let {
        inGame: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, se.D)(), {
        clientEscMenuOptions: qe,
        showDebugOverlay: ye,
        isTouchScreen: Ye
      } = (0, Le.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Qe = (0, te.j)("hideCoordinates"), xe = (0, OM.h)();
      let Re = "settingsMenu:showCoordinates",
        me = "settingsMenu:showChunkCoordinates";

      function he(ee) {
        const Pe = new Intl.DisplayNames([ee], {
          type: "language"
        }).of(ee);
        return Pe.charAt(0).toUpperCase() + Pe.slice(1)
      }
      return Qe && (Re = "settingsMenu:showCoordinatesHidden", me = "settingsMenu:showChunkCoordinatesHidden"), (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, tN.jsx)(qq, {}), Pe && le.featureFlags.canUseInviteLinks && (0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Ne("settingsMenu:inviteLink")
          }), (0, tN.jsx)(IM.h, {})]
        }), (0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Ne("settingsMenu:language")
          }), (0, tN.jsx)(iM.d, {
            options: Object.entries(se.n).map((ee => {
              let [Pe, Ne] = ee;
              return {
                label: (0, tN.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, tN.jsx)("img", {
                    src: Ne.flagImg,
                    alt: "flag"
                  }), (0, tN.jsxs)("span", {
                    children: [he(Pe), " ", (0, tN.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", Pe, ")"]
                    })]
                  })]
                }),
                value: Pe
              }
            })),
            value: Me.code,
            onChange: ee => {
              dP.h.get().setCurrentLanguage(ee.value)
            }
          })]
        }), (0, tN.jsx)(qN.e, {
          label: Ne("settingsMenu:uiSize"),
          options: yq.map((ee => ({
            value: String(ee),
            label: `${Math.round(100*ee)}%`
          }))),
          value: String(qe.uiSize),
          onChange: ee => {
            Le.d.setClientEscMenuOptions({
              uiSize: Number(ee)
            })
          },
          circleInfoText: Ne("settingsMenu:uiSizeInfo")
        }), Pe && Ye && (0, Pq.b)() && (0, tN.jsx)(eq, {}), !(0, le.isMobileApp)() && (0, ZP.m)() && le.featureFlags.useForceRotateForceFullscreenOverlay && (0, tN.jsx)(qN.d, {
          label: Ne("settingsMenu:disableFullscreenMode"),
          checked: qe.disableFullscreen,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              disableFullscreen: ee
            })
          }
        }), (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.d, {
            label: Ne(Re),
            checked: qe.showCoordinates,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showCoordinates: ee
              })
            },
            disabled: Qe
          }), (0, tN.jsx)(qN.d, {
            label: Ne(me),
            checked: qe.showChunkCoordinates,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showChunkCoordinates: ee
              })
            },
            disabled: Qe
          }), (0, tN.jsx)(qN.d, {
            label: Ne("settingsMenu:showFps"),
            checked: qe.showFPS,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showFPS: ee
              })
            }
          }), "site" !== xe && (0, tN.jsx)(qN.d, {
            label: Ne("settingsMenu:showChat"),
            checked: null === xe && qe.showChat,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showChat: ee
              })
            },
            disabled: null !== xe,
            note: Yq(xe, Ne)
          }), (0, tN.jsx)(qN.d, {
            label: Ne("settingsMenu:showDebugOverlay"),
            checked: ye,
            onClick: ee => {
              Le.d.set({
                showDebugOverlay: ee
              })
            }
          }), (0, tN.jsx)(qN.d, {
            label: Ne("settingsMenu:showNewItemIndicator"),
            checked: qe.showNewItemIndicator,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showNewItemIndicator: ee
              })
            }
          }), (0, tN.jsx)(qN.d, {
            label: Ne("settingsMenu:showTeamSymbols"),
            checked: qe.showTeamSymbols,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showTeamSymbols: ee
              })
            },
            circleInfoText: Ne("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, tN.jsx)(qN.d, {
          label: Ne("settingsMenu:legacyNavigationBar"),
          checked: qe.legacyNavigationBar,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              legacyNavigationBar: ee
            })
          },
          circleInfoText: Ne("settingsMenu:legacyNavigationBarInfo")
        })]
      })
    }));

    function lq(ee) {
      return `${Math.round(100*ee)}%`
    }
    const sq = (0, Me.memo)((function() {
      const {
        t: ee
      } = (0, se.D)(), {
        soundVolume: Pe,
        musicVolume: Ne,
        clientEscMenuOptions: Me
      } = (0, Le.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.i, {
            name: ee("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Ne,
            onChange: ee => {
              Le.d.set({
                musicVolume: Math.round(100 * ee) / 100
              })
            },
            format: lq
          }), (0, tN.jsx)(qN.i, {
            name: ee("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Pe,
            onChange: ee => {
              Le.d.set({
                soundVolume: Math.round(100 * ee) / 100
              })
            },
            format: lq
          })]
        }), (0, tN.jsx)(qN.d, {
          label: ee("settingsMenu:showSoundDirections"),
          checked: Me.showSoundDirections,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              showSoundDirections: ee
            })
          },
          circleInfoText: ee("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Qq = Ne(1112),
      xq = Ne(3213),
      Rq = Ne(3201);
    const Lq = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function mq() {
      const {
        t: ee
      } = (0, se.D)(), Pe = (0, pM.d)(), {
        mobilePushNotificationsCanAsk: Ne
      } = (0, Le.m)(["mobilePushNotificationsCanAsk"]), [qe, ye] = (0, Me.useState)(null), [Ye, te] = (0, Me.useState)(!1), [le, Qe] = (0, Me.useState)(null), [xe, Re] = (0, Me.useState)(!1), me = (0, Me.useCallback)((() => {
        (0, xq.e)().then((ee => {
          Pe.current && (ye(ee), te(!1))
        })).catch((ee => {
          console.error("Failed to load push notification targets:", ee), Pe.current && te(!0)
        }))
      }), [Pe]), he = (0, Me.useCallback)((() => {
        (0, Rq.e)().then((ee => {
          Pe.current && Qe((() => ee))
        }))
      }), [Pe]);
      (0, Me.useEffect)((() => {
        me()
      }), [me]), (0, Me.useEffect)((() => {
        he()
      }), [he, Ne]), (0, ue.i)(xq.l, me);
      const He = null === qe ? [] : Object.keys(Lq).filter((ee => qe[ee] > 0));
      return (0, tN.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, tN.jsx)("div", {
          className: "SliderText",
          children: ee("notificationSettings:pushNotifications")
        }), null === qe && Ye && (0, tN.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ee("notificationSettings:pushTargetsLoadFailed")
        }), null !== qe && 0 === He.length && (0, tN.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ee("notificationSettings:pushTargetsNone")
        }), He.length > 0 && (0, tN.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: He.map((Pe => {
            var Ne;
            return (0, tN.jsx)("li", {
              children: ee(Lq[Pe], {
                count: null !== (Ne = null === qe || void 0 === qe ? void 0 : qe[Pe]) && void 0 !== Ne ? Ne : 0
              })
            }, Pe)
          }))
        }), null !== le && (0, tN.jsx)(eN.e, {
          className: "PushNotificationSettingsButton",
          loading: xe,
          onClick: () => {
            Re(!0), le().catch((ee => {
              console.error("Failed to turn on push notifications:", ee)
            })).finally((() => {
              Pe.current && (Re(!1), he())
            }))
          },
          children: ee("notificationSettings:pushTurnOn")
        })]
      })
    }
    var hq = Ne(4548),
      uq = Ne(3177),
      Hq = Ne(2225);
    async function Xq() {
      return "dailyDropReminderAsked_" + (await YP.userContextManager.getCurrentUserContext()).whamm
    }

    function dq(ee) {
      return async function(ee) {
        if (ee.remindersOn || (0, Le.h)(Le.d.get("gameState"))) return null;
        const Pe = await Xq();
        if (null !== je.k.getItem(Pe)) return null;
        const [Ne, Me] = await Promise.all([(0, Rq.e)().catch((ee => (console.error("Couldn't tell whether this device can take push notifications:", ee), null))), Vq()]);
        if (null === Ne && !Me) return null;
        if (null !== Ne && ((0, uq.b)() || (0, Rq.i)())) return null;
        return {
          askedKey: Pe,
          requester: Ne
        }
      }(ee).catch((ee => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ee), null)))
    }

    function Vq() {
      return (0, xq.e)().then((ee => ee.app + ee.browser + ee.msnPlay > 0), (ee => (console.error("Couldn't tell where push notifications reach this account:", ee), !0)))
    }
    async function Fq(ee) {
      const Pe = (0, hq.o)({
          remindersOn: !0
        }),
        Ne = null === ee ? Promise.resolve() : ee(),
        [Me, qe] = await Promise.allSettled([Pe, Ne]);
      "rejected" === Me.status && console.error("Failed to turn on Lucky Skin Block reminders:", Me.reason), "rejected" === qe.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", qe.reason), "rejected" !== Me.status && "rejected" !== qe.status || Hq.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Sq = {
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
      Zq = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function jq(ee) {
      let {
        setting: Pe,
        value: Ne
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), ye = (0, pM.d)(), [Ye, te] = (0, Me.useState)(null), [le, Qe] = (0, Me.useState)(!1), [xe, Re] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        "remindersOn" === Pe && (0, Rq.e)().then((ee => {
          ye.current && Re((() => ee))
        }), (ee => {
          console.error("Couldn't tell whether this device can take push notifications:", ee)
        }))
      }), [Pe, ye]), (0, tN.jsx)(qN.d, {
        className: MM()({
          DailyDropSettingFailed: le
        }),
        label: qe(Zq[Pe].label),
        checked: null !== Ye && void 0 !== Ye ? Ye : Ne,
        note: le ? qe("dailyDrop:settingFailed") : void 0,
        onClick: ee => {
          null === Ye && (te(ee), Qe(!1), ee && null !== xe && xe().catch((ee => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ee)
          })), (0, hq.n)("daily_drop.setting", `${Zq[Pe].reportAs}_${ee?"on":"off"}`), "remindersOn" === Pe && Xq().then((ee => {
            je.k.setItem(ee, !0)
          }), (ee => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ee)
          })), (0, hq.o)("hidden" === Pe ? {
            hidden: ee
          } : {
            remindersOn: ee
          }).catch((ee => {
            console.error(`Failed to save the Lucky Skin Block's ${Pe} setting:`, ee), ye.current && Qe(!0)
          })).finally((() => {
            ye.current && te(null)
          })))
        }
      })
    }
    const Kq = (0, Me.memo)((function() {
      const {
        t: ee
      } = (0, se.D)(), {
        clientEscMenuOptions: Pe
      } = (0, Le.m)(["clientEscMenuOptions"]), {
        userContext: Ne
      } = (0, ye.d)(), Me = Ne.dailyDrop;
      return (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [le.featureFlags.useSocialFeatures && (0, tN.jsx)(qN.e, {
          label: ee("notificationSettings:friendRequests"),
          options: Qq.c.map((Pe => ({
            value: Pe,
            label: ee(Sq[Pe].label)
          }))),
          value: Pe.friendRequestNotifications,
          onChange: ee => {
            Le.d.setClientEscMenuOptions({
              friendRequestNotifications: ee
            })
          },
          circleInfoText: (0, tN.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Qq.c.map((Pe => (0, tN.jsxs)("div", {
              children: [(0, tN.jsx)("b", {
                children: ee(Sq[Pe].label)
              }), ": ", ee(Sq[Pe].info)]
            }, Pe)))
          })
        }), le.featureFlags.useSocialFeatures && (0, tN.jsx)(qN.d, {
          label: ee("settingsMenu:showFriendOnlineToasts"),
          checked: Pe.showFriendOnlineToasts,
          onClick: ee => {
            Le.d.setClientEscMenuOptions({
              showFriendOnlineToasts: ee
            })
          }
        }), null !== Me && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(jq, {
            setting: "remindersOn",
            value: Me.remindersOn
          }), (0, tN.jsx)(jq, {
            setting: "hidden",
            value: Me.hidden
          })]
        }), (0, tN.jsx)(mq, {})]
      })
    }));
    var zq = Ne(923),
      Wq = Ne(1024),
      kq = Ne(1074),
      Dq = Ne(5822),
      Jq = Ne(5818),
      vq = Ne(29),
      pq = Ne(1150),
      Aq = Ne(1167),
      nq = Ne(1159);

    function Uq() {
      const {
        t: ee
      } = (0, se.D)(), {
        clientEscMenuOptions: Pe
      } = (0, Le.m)(["clientEscMenuOptions"]), Ne = (0, nq.l)(pq.m), qe = (0, Me.useRef)({
        landscape: !1,
        portrait: !1
      });
      qe.current.landscape ||= (0, Aq.d)(), qe.current.portrait ||= (0, Aq.h)();
      const ye = function(ee, Pe, Ne) {
        return ee ? Pe ? ["portrait", "landscape"] : ["portrait"] : Ne ? ["landscape", "portrait"] : ["landscape"]
      }(Ne, qe.current.landscape, qe.current.portrait);
      return (0, tN.jsx)(tN.Fragment, {
        children: ye.map((Ne => {
          const Me = function(ee) {
              return "portrait" === ee ? "cameraFOVPortrait" : "cameraFOV"
            }(Ne),
            qe = "portrait" === Ne || ye.length > 1,
            Ye = ee("portrait" === Ne ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, tN.jsx)(qN.i, {
            name: qe ? `${ee("settingsMenu:fieldOfView")} (${Ye})` : ee("settingsMenu:fieldOfView"),
            min: pq.g,
            max: pq.e,
            step: 1,
            initValue: Pe[Me],
            onChange: ee => {
              Le.d.setClientEscMenuOptions("cameraFOVPortrait" === Me ? {
                cameraFOVPortrait: ee
              } : {
                cameraFOV: ee
              })
            }
          }, Ne)
        }))
      })
    }
    var wq = Ne(38815);
    var Eq = Ne(6973),
      Tq = Ne(38817);

    function oq() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), {
        clientEscMenuOptions: Ne
      } = (0, Le.m)(["clientEscMenuOptions"]), [qe, ye] = (0, Me.useState)(!1), [Ye, te] = (0, Me.useState)(!1), le = () => {
        ye((0, Tq.u)()), te((0, Eq.h)("pixelScale"))
      };
      (0, Me.useEffect)((() => (le(), (0, Tq.A)(le))), []), (0, ue.i)("appManagerUpdated|clientEscMenuOptions", le);
      const Qe = Ne.pixelSmoothing && (Ye || qe) ? (0, tN.jsx)(gq, {
        on: !Ye
      }) : null;
      return (0, tN.jsx)(qN.i, {
        name: Pe("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ee = Ne.pixelScale) && void 0 !== ee ? ee : 1,
        onChange: ee => {
          const Pe = ee !== Le.d.get("clientEscMenuOptions").pixelScale || (0, Tq.s)();
          Pe && (0, Eq.j)("pixelScale"), Le.d.setClientEscMenuOptions({
            pixelScale: ee
          }), Pe && (0, Tq.g)()
        },
        circleInfoText: Pe("settingsMenu:pixelScaleInfo"),
        note: qe ? Pe("settingsMenu:pixelScaleLowered") : void 0,
        format: ee => `${ee}x`,
        labelAction: Qe
      })
    }

    function gq(ee) {
      let {
        on: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)();
      return (0, tN.jsx)(eN.Z, {
        ariaLabel: Ne("settingsMenu:pixelScaleAutoLabel"),
        active: Pe,
        pressed: Pe,
        onClick: () => {
          Pe ? (0, Eq.j)("pixelScale") : ((0, Eq.d)("pixelScale"), Le.d.setClientEscMenuOptions({
            pixelScale: (0, le.getDeviceDefaultPixelScale)()
          })), (0, Tq.g)()
        },
        children: Ne("settingsMenu:pixelScaleAuto")
      })
    }
    var Gq = Ne(38824),
      rq = Ne(38832),
      Bq = Ne(38841);

    function Cq(ee) {
      var Pe, qe, ye;
      let {
        minChunkAddDist: Ye,
        getValue: Qe,
        onChange: xe,
        setApplySettingsCallback: Re
      } = ee;
      const {
        t: me
      } = (0, se.D)(), {
        clientEscMenuOptions: he
      } = (0, Le.m)(["clientEscMenuOptions", "showDistantNametags"]), [, de] = (0, Me.useReducer)((ee => ee + 1), 0);
      (0, ue.i)("updatedChunkLoadDist", de);
      const Fe = (0, Me.useRef)(he.antiAliasing),
        Se = (0, Me.useRef)(he.useWebGpu),
        [Ze, Ke] = (0, Me.useState)(null),
        [ze, We] = (0, Me.useState)(!1),
        [ke, De] = (0, Me.useState)((() => (0, Jq.h)(le.featureFlags.settings.canUseShaderPacks))),
        [pe] = (0, Me.useState)((() => Le.d.isWebGpuDefaultOff())),
        [Ae] = (0, Me.useState)(Wq.g),
        [ne] = (0, Me.useState)(kq.k),
        [Ue] = (0, Me.useState)((() => !0 === je.k.getItem(He.jc)));
      (0, Me.useEffect)((() => {
        let ee = !1;
        return (0, le.hasUsableWebGpuAdapter)().then((async Pe => {
          const Ne = !Pe && await (0, Bq.e)();
          ee || (Ke(Pe || Ne), We(Ne))
        })), (0, Jq.j)(le.featureFlags.settings.canUseShaderPacks) && (0, Dq.f)().then((async Pe => {
          const Me = null !== Pe && await async function(ee) {
            const [{
              isShaderPackActive: Pe
            }, {
              loadPageShaderPackCompiler: Me
            }] = await Promise.all([Ne.e(204).then((() => Ne(10258))), Promise.all([Ne.e(110), Ne.e(197)]).then((() => Ne(10217)))]);
            return Pe(ee, await Me())
          }(Pe);
          ee || De(Me)
        })), () => {
          ee = !0
        }
      }), []);
      const we = (!(ke && !Ue) || !ze) && Ze,
        Ee = function(ee, Pe, Ne, Me, qe, ye) {
          return ye ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, wq.d)(Ne, Me) && !0 === Pe ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Pe ? "settingsMenu:newWebGpu" : qe ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ee && !1 !== Pe,
            disabled: !0 !== Pe
          }
        }(he.useWebGpu, we, ke, pe, Ae, ne),
        Te = (0, te.j)("lightingOverride"),
        oe = !(0, Xe.B)(Te);
      let ge = "settingsMenu:enableLighting";
      oe && (ge = Te ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Ge = ee => {
          var Pe, Ne;
          const Me = null !== (Pe = ee.antiAliasing) && void 0 !== Pe ? Pe : he.antiAliasing,
            qe = null !== (Ne = ee.useWebGpu) && void 0 !== Ne ? Ne : he.useWebGpu,
            ye = Me !== Fe.current || qe !== Se.current;
          Re(ye ? qN.m : null)
        },
        re = (0, te.j)("fogChunkDistanceOverride"),
        Be = (0, te.j)("fogBlockDistanceOverride"),
        Ce = !(0, Xe.B)(re) || !(0, Xe.B)(Be),
        fe = Ce ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Ie, ie] = (0, Ve.c)(Ye),
        [Oe, ce] = (0, rq.e)(Ye),
        ae = me("settingsMenu:chunkLoadDistanceDeviceLimit"),
        be = Math.min(null !== (Pe = Qe("chunkHorizAddDist")) && void 0 !== Pe ? Pe : Ye[0], Oe),
        [eP] = (0, Me.useState)((() => Je("chunkHorizAddDist"))),
        [PP] = (0, Me.useState)((() => Je("chunkVertAddDist"))),
        NP = !Ce && function(ee, Pe) {
          return !0 === ee.showFog && ee.fogChunkDistance > Pe
        }(he, be);
      return (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.i, {
            name: me("settingsMenu:horizontalChunkLoadDistance"),
            min: Ye[0],
            max: Ie,
            selectableMax: Oe,
            cappedNote: ae,
            cappedNoteOnPush: !0,
            formatLabel: ve(Oe, eP, Ye),
            step: 1,
            initValue: be,
            onChange: ee => {
              !0 === Qe("showFog") && ee < Qe("fogChunkDistance") && xe("fogChunkDistance", ee), xe("chunkHorizAddDist", ee, eP.toSave(ee, Oe, Ye)), vq.l.Dx("updatedChunkLoadDist")
            },
            circleInfoText: me("settingsMenu:chunkLoadDistanceInfo")
          }), (0, tN.jsx)(qN.i, {
            name: me("settingsMenu:verticalChunkLoadDistance"),
            min: Ye[1],
            max: ie,
            selectableMax: ce,
            cappedNote: ae,
            cappedNoteOnPush: !0,
            formatLabel: ve(ce, PP, Ye),
            step: 1,
            initValue: Math.min(null !== (qe = Qe("chunkVertAddDist")) && void 0 !== qe ? qe : Ye[1], ce),
            onChange: ee => {
              xe("chunkVertAddDist", ee, PP.toSave(ee, ce, Ye)), vq.l.Dx("updatedChunkLoadDist")
            },
            circleInfoText: me("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.d, {
            label: me(fe),
            checked: he.showFog,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showFog: ee
              })
            },
            disabled: Ce,
            className: MM()({
              SettingBoxWarning: NP
            })
          }), (0, tN.jsx)(qN.i, {
            name: me("settingsMenu:fogChunkDistance"),
            min: Ye[0],
            max: zq.d.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (ye = he.fogChunkDistance) && void 0 !== ye ? ye : Ye[0],
            onChange: ee => {
              Le.d.setClientEscMenuOptions({
                fogChunkDistance: ee
              }), vq.l.Dx("fogChunkDistanceChanged", ee)
            },
            circleInfoText: me("settingsMenu:fogChunkDistanceInfo"),
            disabled: Ce || !1 === Qe("showFog"),
            className: MM()({
              SettingBoxWarning: NP
            })
          }), NP && (0, tN.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: me("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(Uq, {}), (0, tN.jsx)(oq, {})]
        }), (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.d, {
            label: me("settingsMenu:chunkFadeIn"),
            checked: he.chunkFadeIn,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                chunkFadeIn: ee
              })
            },
            circleInfoText: me("settingsMenu:chunkFadeInInfo")
          }), yN.devTools.supports("chunkBorders") && (0, tN.jsx)(qN.d, {
            label: me("settingsMenu:showChunkBorders"),
            checked: he.showChunkBorders,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                showChunkBorders: ee
              })
            },
            circleInfoText: me("settingsMenu:showChunkBordersInfo")
          }), (0, tN.jsx)(qN.d, {
            label: me(ge),
            checked: he.enableLighting,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                enableLighting: ee
              })
            },
            disabled: oe
          }), (0, tN.jsx)(qN.d, {
            label: me("settingsMenu:disableViewBobbing"),
            checked: he.disableBobbing,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                disableBobbing: ee
              })
            },
            circleInfoText: me("settingsMenu:disableViewBobbingInfo")
          }), (0, tN.jsx)(qN.d, {
            label: me("settingsMenu:antiAliasing"),
            checked: he.antiAliasing,
            onClick: ee => {
              Ge({
                antiAliasing: ee
              }), (0, Eq.j)("antiAliasing"), Le.d.setClientEscMenuOptions({
                antiAliasing: ee
              })
            },
            circleInfoText: me("settingsMenu:antiAliasingInfo")
          }), (0, tN.jsx)(qN.d, {
            label: me("settingsMenu:pixelSmoothing"),
            checked: he.pixelSmoothing,
            onClick: ee => {
              Le.d.setClientEscMenuOptions({
                pixelSmoothing: ee
              })
            },
            circleInfoText: me("settingsMenu:pixelSmoothingInfo")
          }), (0, tN.jsx)(qN.d, {
            label: me("settingsMenu:distantNametags"),
            checked: (0, Gq.b)(),
            onClick: ee => {
              Le.d.set({
                showDistantNametags: ee
              })
            },
            circleInfoText: me("settingsMenu:distantNametagsInfo")
          }), (0, tN.jsx)(qN.d, {
            label: me(Ee.translationKey),
            checked: Ee.checked,
            onClick: ee => {
              Ge({
                useWebGpu: ee
              }), Le.d.setWebGpuSettingByToggle(ee)
            },
            circleInfoText: me("settingsMenu:newWebGpuInfo"),
            disabled: Ee.disabled
          })]
        })]
      })
    }
    var fq = Ne(12866),
      Iq = Ne(38843),
      iq = Ne(12878),
      Oq = Ne(12958),
      cq = Ne(38851);
    const aq = {
        color: 16777215,
        name: "white"
      },
      bq = {
        color: 0,
        name: "black"
      },
      ey = [aq, {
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
      }, bq],
      Py = [bq, aq];

    function Ny(ee) {
      return `${ee} px`
    }

    function My(ee) {
      return `${ee}%`
    }

    function qy(ee) {
      let {
        settings: Pe,
        onChange: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)(), qe = (ee, Me) => {
        Ne((0, cq.z)(Pe, ee, Me))
      }, ye = function(ee, Ne) {
        let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ny;
        const {
          min: ye,
          max: Ye,
          step: te
        } = cq.c[ee];
        return (0, tN.jsx)(qN.i, {
          name: Ne,
          min: ye,
          max: Ye,
          step: te,
          initValue: Pe[ee],
          format: Me,
          onChange: Pe => {
            qe(ee, Pe)
          }
        }, ee)
      }, Ye = (ee, Ne, ye) => (0, tN.jsx)(Oq.b, {
        label: ee,
        value: (0, cq.m)(Pe[Ne]),
        swatches: ye.map((ee => {
          let {
            color: Pe,
            name: Ne
          } = ee;
          return {
            colour: (0, cq.m)(Pe),
            label: Me(`crosshairSettings:color_${Ne}`)
          }
        })),
        customLabel: Me("crosshairSettings:customColor"),
        onChange: ee => {
          const Pe = (0, cq.r)(ee);
          null !== Pe && qe(Ne, Pe)
        }
      }), te = ["lines", "dot", "circle"].filter((ee => Pe[ee])), le = (ee, Ne, Me) => (0, tN.jsx)(qN.d, {
        label: Ne,
        checked: Pe[ee],
        disabled: 1 === te.length && te[0] === ee,
        circleInfoText: Me,
        onClick: Pe => {
          qe(ee, Pe)
        }
      }, ee), Qe = "shapes" === Pe.style;
      return (0, tN.jsxs)(tN.Fragment, {
        children: [(0, tN.jsx)(qN.e, {
          label: Me("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Me("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Me("crosshairSettings:styleShapes")
          }],
          value: Pe.style,
          onChange: ee => {
            qe("style", ee)
          }
        }), Ye(Me("crosshairSettings:color"), "color", ey), ye("opacity", Me("crosshairSettings:opacity"), My), !Qe && ye("size", Me("crosshairSettings:size"), My), Qe && (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [le("lines", Me("crosshairSettings:lines")), Pe.lines && ye("lineLength", Me("crosshairSettings:lineLength")), Pe.lines && ye("lineThickness", Me("crosshairSettings:lineThickness")), Pe.lines && ye("gap", Me("crosshairSettings:gap")), Pe.lines && le("tStyle", Me("crosshairSettings:tStyle"))]
        }), Qe && (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [le("dot", Me("crosshairSettings:dot")), Pe.dot && ye("dotSize", Me("crosshairSettings:dotSize"))]
        }), Qe && (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [le("circle", Me("crosshairSettings:circle")), Pe.circle && ye("circleRadius", Me("crosshairSettings:circleRadius")), Pe.circle && ye("circleThickness", Me("crosshairSettings:circleThickness"))]
        }), (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ye("outline", Me("crosshairSettings:outline"), (ee => ee > 0 ? Ny(ee) : Me("crosshairSettings:off"))), Pe.outline > 0 && Ye(Me("crosshairSettings:outlineColor"), "outlineColor", Py)]
        }), le("growOnClick", Me("crosshairSettings:growOnClick")), Qe && le("forGuns", Me("crosshairSettings:forGuns"), Me("crosshairSettings:forGunsInfo"))]
      })
    }
    var yy = Ne(1639),
      Yy = Ne(7424),
      ty = Ne(7539),
      ly = Ne(7571),
      sy = Ne(7583);
    const Qy = ["sky", "grass", "stone", "sand", "snow", "night"],
      xy = "4rem";

    function Ry(ee) {
      return {
        backgroundImage: `url(${ee})`,
        backgroundSize: `${xy} ${xy}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Ly(ee) {
      return {
        ...(() => {
          switch (ee) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Ry(Yy);
            case "stone":
              return Ry(ty);
            case "sand":
              return Ry(ly);
            case "snow":
              return Ry(sy);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function my(ee) {
      return Object.freeze({
        ...cq.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ee
      })
    }
    const hy = [{
        id: "default",
        settings: cq.f
      }, {
        id: "cross",
        settings: my({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: my({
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
        settings: my({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: my({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: my({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: my({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: my({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      uy = ["growOnClick", "forGuns"];
    var Hy = Ne(38853);

    function Xy(ee) {
      let {
        label: Pe,
        selected: Ne,
        onClick: Me,
        className: qe,
        style: ye,
        children: Ye
      } = ee;
      return (0, tN.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Ne,
        title: Pe,
        "aria-label": Pe,
        "data-pad-focusable": !0,
        className: MM()("CrosshairBackdropSwatch", qe, {
          Selected: Ne
        }),
        style: ye,
        onClick: Me,
        children: Ye
      })
    }

    function dy(ee) {
      let {
        backdrop: Pe,
        onChange: Ne,
        game: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": qe("crosshairSettings:background"),
        children: [Me && (0, tN.jsx)(Xy, {
          label: qe("crosshairSettings:bg_game"),
          selected: Me.selected,
          onClick: Me.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, tN.jsx)(PN.b, {
            name: "cube"
          })
        }), Qy.map((ee => (0, tN.jsx)(Xy, {
          label: qe(`crosshairSettings:bg_${ee}`),
          selected: !(null !== Me && void 0 !== Me && Me.selected) && ee === Pe,
          style: Ly(ee),
          onClick: () => {
            Ne(ee)
          }
        }, ee)))]
      })
    }

    function Vy(ee) {
      let {
        settings: Pe,
        touch: Ne,
        backdrop: Me,
        onChange: qe
      } = ee;
      const {
        t: ye
      } = (0, se.D)(), Ye = function(ee) {
        var Pe;
        return null !== (Pe = hy.find((Pe => (0, cq.v)(Pe.settings, ee, uy)))) && void 0 !== Pe ? Pe : null
      }(Pe);
      return (0, tN.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": ye("crosshairSettings:presets"),
        children: hy.map((ee => {
          const te = (null === Ye || void 0 === Ye ? void 0 : Ye.id) === ee.id;
          return (0, tN.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": te,
            "data-pad-focusable": !0,
            className: MM()("CrosshairPreset", {
              Selected: te
            }),
            onClick: () => {
              qe(function(ee, Pe) {
                return {
                  ...Pe.settings,
                  growOnClick: ee.growOnClick,
                  forGuns: ee.forGuns
                }
              }(Pe, ee))
            },
            children: [(0, tN.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Ly(Me),
              children: (0, tN.jsx)(Hy.c, {
                settings: ee.settings,
                touch: Ne,
                inPreview: !0
              })
            }), (0, tN.jsx)("div", {
              className: "CrosshairPresetName",
              children: ye(`crosshairSettings:preset_${ee.id}`)
            })]
          }, ee.id)
        }))
      })
    }
    var Fy = Ne(2318);

    function Sy(ee, Pe) {
      const [Ne, qe] = (0, Me.useState)(!1), ye = () => {
        qe(!1)
      }, [Ye, te] = (0, Me.useState)(!1), le = (0, Me.useRef)({
        growOnClick: ee.growOnClick,
        forGuns: ee.forGuns
      });
      (0, Me.useEffect)((() => {
        const Pe = le.current;
        le.current = {
          growOnClick: ee.growOnClick,
          forGuns: ee.forGuns
        }, (ee.growOnClick && !Pe.growOnClick || ee.forGuns && !Pe.forGuns) && te(!0)
      }), [ee.growOnClick, ee.forGuns]), (0, Me.useEffect)((() => {
        if (!Ye) return;
        const ee = setTimeout((() => {
          te(!1)
        }), 600);
        return () => {
          clearTimeout(ee)
        }
      }), [Ye]);
      const se = Ne || Ye;
      return {
        view: {
          pressed: se,
          spread: se && ee.forGuns && !ee.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ee => {
            !ee.target.closest(Pe) && (0, Fy.c)(ee.currentTarget, ee.pointerId) && qe(!0)
          },
          onPointerUp: ye,
          onPointerCancel: ye,
          onLostPointerCapture: ye
        }
      }
    }

    function Zy(ee) {
      let {
        settings: Pe,
        touch: Ne,
        backdrop: Me,
        className: qe,
        children: ye,
        label: Ye
      } = ee;
      const te = Sy(Pe, ".CrosshairStageControls");
      return (0, tN.jsxs)(yM.e, {
        level: 2,
        className: MM()("CrosshairStage", qe),
        style: Ly(Me),
        ...te.handlers,
        children: [(0, tN.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Ye,
          children: (0, tN.jsx)(Hy.c, {
            settings: Pe,
            touch: Ne,
            inPreview: !0,
            ...te.view
          })
        }), ye]
      })
    }
    const jy = "crosshairFullScreen";

    function Ky(ee) {
      let {
        settings: Pe,
        touch: Ne,
        backdrop: ye,
        onBackdrop: Ye,
        inGame: te,
        onChange: le,
        onClose: Qe
      } = ee;
      const {
        t: xe
      } = (0, se.D)(), Re = (0, Me.useRef)(null);
      (0, yy.m)("popup", Re, Qe),
      function(ee) {
        const Pe = (0, Me.useRef)(ee);
        Pe.current = ee, (0, Me.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [jy]: !0
          }, "");
          let ee = !1;
          const Ne = () => {
            ee = !0, Pe.current()
          };
          return window.addEventListener("popstate", Ne), () => {
            var Pe;
            window.removeEventListener("popstate", Ne), !ee && null !== (Pe = window.history.state) && void 0 !== Pe && Pe[jy] && window.history.back()
          }
        }), [])
      }(Qe);
      const me = (0, Me.useRef)(Qe);
      me.current = Qe, (0, Me.useEffect)((() => {
        function ee(ee) {
          "Escape" === ee.key && (ee.stopPropagation(), me.current())
        }
        return window.addEventListener("keydown", ee, !0), () => {
          window.removeEventListener("keydown", ee, !0)
        }
      }), []);
      const he = Sy(Pe, ".CrosshairFullScreenPanel"),
        [ue, He] = (0, Me.useState)(!0),
        Xe = ue && te;
      (0, Me.useEffect)((() => {
        if (Xe) return Le.d.set({
          crosshairGameView: !0
        }), () => {
          Le.d.set({
            crosshairGameView: !1
          })
        }
      }), [Xe]);
      const [de, Ve] = (0, Me.useState)(!0);
      return (0, qe.createPortal)((0, tN.jsxs)("div", {
        ref: Re,
        className: "CrosshairFullScreen",
        style: Xe ? void 0 : Ly(ye),
        ...he.handlers,
        children: [(0, tN.jsx)(Hy.c, {
          settings: Pe,
          touch: Ne,
          inEditor: !0,
          ...he.view
        }), (0, tN.jsxs)(yM.e, {
          level: 2,
          className: MM()("CrosshairFullScreenPanel", {
            Collapsed: !de
          }),
          children: [(0, tN.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, tN.jsx)(dy, {
              backdrop: ye,
              onChange: ee => {
                He(!1), Ye(ee)
              },
              game: te ? {
                selected: Xe,
                onSelect: () => {
                  He(!0)
                }
              } : void 0
            }), (0, tN.jsx)(eN.Z, {
              className: "CrosshairPanelToggle",
              ariaLabel: xe(de ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Ve(!de)
              },
              children: (0, tN.jsx)(PN.b, {
                name: de ? "caret-up" : "pen"
              })
            }), (0, tN.jsx)(eN.e, {
              className: "CrosshairFullScreenDone",
              onClick: Qe,
              padDefaultFocus: !0,
              children: xe("crosshairSettings:done")
            })]
          }), de && (0, tN.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, tN.jsx)(Vy, {
              settings: Pe,
              touch: Ne,
              backdrop: ye,
              onChange: le
            }), (0, tN.jsx)(qy, {
              settings: Pe,
              onChange: le
            })]
          })]
        })]
      }), document.body)
    }
    var zy = Ne(5437),
      Wy = Ne(38867);

    function ky(ee) {
      let {
        settings: Pe,
        onChange: Ne
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), ye = (0, Wy.f)(Pe), [Ye, te] = (0, zy.k)(), [le, Qe] = (0, Me.useState)(!1), xe = (0, Me.useRef)(null), [Re, Le] = (0, zy.k)(), [me, he] = (0, Me.useState)(!1);
      return (0, tN.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, tN.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, tN.jsxs)(eN.Z, {
            className: MM()("CrosshairCopy", {
              ActiveSecondaryButton: Ye
            }),
            onClick: () => {
              (0, zy.h)(ye, {
                useShareSheet: !1,
                onOutcome: ee => {
                  Qe("failed" === ee), "copied" === ee && te()
                }
              })
            },
            children: [(0, tN.jsx)(PN.b, {
              name: Ye ? "check" : "copy"
            }), " ", qe(Ye ? "general:copied" : "crosshairSettings:copy")]
          }), (0, tN.jsx)(MN.b, {
            className: "CrosshairPaste",
            domRef: xe,
            ariaLabel: qe("crosshairSettings:paste"),
            placeholderText: qe("crosshairSettings:paste"),
            onValueChange: ee => {
              const Pe = (0, Wy.e)(ee);
              he(!Pe && ee.trim().length >= Wy.d), Pe && (Ne(Pe), xe.current.value = "", Le())
            }
          })]
        }), le && (0, tN.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: ye,
          "aria-label": qe("crosshairSettings:copy"),
          onFocus: ee => {
            ee.currentTarget.select()
          }
        }), (0, tN.jsxs)("div", {
          "aria-live": "polite",
          children: [me && (0, tN.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: qe("crosshairSettings:pasteInvalid")
          }), Re && !me && (0, tN.jsx)("div", {
            className: "CrosshairShareNote",
            children: qe("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Dy = Ne(38871);
    let Jy = "sky";

    function vy() {
      const {
        t: ee
      } = (0, se.D)(), {
        isTouchScreen: Pe,
        gameState: Ne,
        clientEscMenuOptions: qe
      } = (0, Le.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), ye = (0, Dy.l)(), [Ye, te] = (0, Me.useState)(Jy), le = ee => {
        Jy = ee, te(ee)
      }, [Qe, xe] = (0, Me.useState)(!1);
      return (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, tN.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, tN.jsx)(Zy, {
            className: "CrosshairPreviewStage",
            settings: ye,
            touch: Pe,
            backdrop: Ye,
            label: ee("crosshairSettings:preview"),
            children: (0, tN.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, tN.jsx)(dy, {
                backdrop: Ye,
                onChange: le
              }), (0, tN.jsxs)(eN.Z, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  xe(!0)
                },
                children: [(0, tN.jsx)(PN.b, {
                  name: "expand"
                }), " ", ee("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, tN.jsx)("div", {
          className: "SettingBox",
          children: (0, tN.jsx)(Vy, {
            settings: ye,
            touch: Pe,
            backdrop: Ye,
            onChange: Dy.g
          })
        }), (0, tN.jsx)(ky, {
          settings: ye,
          onChange: Dy.g
        }), Pe && (0, tN.jsx)(iq.d, {
          note: (0, Iq.g)(Pe, qe.touchActionButtons) ? ee("crosshairSettings:touchNote") : void 0
        }), (0, tN.jsx)(qy, {
          settings: ye,
          onChange: Dy.g
        }), Qe && (0, tN.jsx)(Ky, {
          settings: ye,
          touch: Pe,
          backdrop: Ye,
          onBackdrop: le,
          inGame: "inGame" === Ne,
          onChange: Dy.g,
          onClose: () => {
            xe(!1)
          }
        })]
      })
    }
    var py = Ne(12871),
      Ay = Ne(8105),
      ny = Ne(38875),
      Uy = Ne(6654),
      wy = Ne(2614),
      Ey = Ne(38880),
      Ty = Ne(12995),
      oy = Ne(1114);
    const gy = (0, Me.memo)((function() {
      const {
        clientEscMenuOptions: ee
      } = (0, Le.m)(["clientEscMenuOptions"]), {
        recording: Pe,
        clipping: Ne,
        hasClipBuffer: qe
      } = (0, cM.m)("replayRecorder"), ye = (0, cM.i)("connectedGame", (ee => ee.replay)), Ye = (0, Uy.j)(), le = !1 === (0, te.j)("canRecordReplays"), se = !(0, Ey.g)();
      (0, Me.useEffect)((() => {
        Qe.gameBridge.send("setRecorderPrefs", {
          clipping: ee.enableClipping,
          clipSeconds: ee.clipDurationSeconds
        })
      }), [ee.enableClipping, ee.clipDurationSeconds]);
      const xe = Ye || ye,
        Re = !xe && !le && !se,
        he = Pe || Re,
        ue = Re,
        He = ue && Ne && !Pe;

      function Xe() {
        he && Qe.gameBridge.send("toggleRecording", null)
      }
      return (0, tN.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Pe ? (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsxs)(eN.R, {
                className: "ReplayViewerCategoryButton",
                onClick: Xe,
                disabled: !he,
                children: [(0, tN.jsx)("span", {
                  children: "Stop Recording"
                }), (0, tN.jsx)(wy.e, {
                  noaAction: "recordGame"
                })]
              }), (0, tN.jsx)(ny.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, tN.jsxs)(eN.e, {
              className: "ReplayViewerCategoryButton",
              onClick: Xe,
              disabled: !he,
              children: [(0, tN.jsx)("span", {
                children: "Start Recording"
              }), (0, tN.jsx)(wy.e, {
                noaAction: "recordGame"
              })]
            })
          }), se && (0, tN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Ty.e.appCantSave.text
          }), le && !se && (0, tN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), xe && !Pe && !se && (0, tN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, tN.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, tN.jsx)(qN.d, {
            label: "Enable clipping",
            checked: ee.enableClipping,
            disabled: !ue,
            onClick: function(ee) {
              ue && Le.d.setClientEscMenuOptions({
                enableClipping: ee
              })
            },
            className: MM()({
              SettingBoxDisabled: !ue
            })
          }), (0, tN.jsx)(qN.i, {
            name: "Clip duration (seconds)",
            min: oy.o,
            max: oy.k,
            step: oy.d,
            initValue: ee.clipDurationSeconds,
            onChange: function(ee) {
              Le.d.setClientEscMenuOptions({
                clipDurationSeconds: ee
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !ue || !ee.enableClipping
          })]
        }), (0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsxs)(eN.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              He && Qe.gameBridge.send("saveClip", null)
            },
            disabled: !He,
            children: [(0, tN.jsx)("span", {
              children: "Record clip"
            }), (0, tN.jsx)(wy.e, {
              noaAction: "recordClip"
            })]
          }), ee.enableClipping && !qe && ue && !Pe && (0, tN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Pe && (0, tN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsxs)(eN.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Uy.h)(!0), me.h.close()
            },
            disabled: Ye,
            children: [(0, tN.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, tN.jsx)(wy.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Ye && (0, tN.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, tN.jsx)("iframe", {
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
    var Gy = Ne(5060);
    const ry = {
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
    let By = ry,
      Cy = null,
      fy = 0;

    function Iy() {
      var ee;
      const Pe = YP.userContextManager.peekCurrentUserContextOwner();
      return null === Pe ? null : null !== (ee = Pe.signedInAccountId()) && void 0 !== ee ? ee : "guest"
    }

    function iy(ee, Pe) {
      return ee.kind === Pe.kind && ee.categories.bug === Pe.categories.bug && ee.categories.feedback === Pe.categories.feedback && ee.severities.bug === Pe.severities.bug && ee.severities.feedback === Pe.severities.feedback && ee.text === Pe.text && ee.game === Pe.game
    }

    function Oy() {
      const ee = Iy();
      return null !== ee && null !== Cy && ee !== Cy && ay(), {
        opened: By,
        owner: null !== ee && void 0 !== ee ? ee : Cy,
        confirmedSends: fy
      }
    }

    function cy(ee, Pe) {
      By = function(ee) {
        let {
          categories: Pe,
          text: Ne,
          game: Me
        } = ee;
        return null === Pe.bug && null === Pe.feedback && "" === Ne && "" === Me
      }(ee) ? ry : ee, Cy = null !== Pe && void 0 !== Pe ? Pe : Iy()
    }

    function ay() {
      By = ry, Cy = null
    }
    const by = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      eY = {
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
      PY = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      NY = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      MY = {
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
      qY = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      yY = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      YY = 1048576;

    function tY(ee) {
      return ee.contentTypes.some((ee => ee.startsWith("video/")))
    }

    function lY(ee) {
      return {
        min: String(ee.minTextLength),
        max: String(ee.maxFiles),
        size: String(Math.floor(ee.maxFileBytes / YY))
      }
    }
    const sY = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function QY(ee, Pe) {
      return "attachmentTypeNotAllowed" !== ee || tY(Pe) ? sY[ee] : "feedback:fileTypeImages"
    }
    var xY = Ne(6143);
    const RY = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function LY(ee) {
      var Pe;
      const Ne = null === (Pe = /\.([a-z0-9]+)$/i.exec(ee.name)) || void 0 === Pe ? void 0 : Pe[1].toLowerCase(),
        Me = "" === ee.type && void 0 !== Ne ? RY[Ne] : void 0;
      return void 0 === Me ? ee : new File([ee], ee.name, {
        type: Me,
        lastModified: ee.lastModified
      })
    }

    function mY(ee, Pe) {
      return ee.contentTypes.some((ee => ee === Pe))
    }

    function hY(ee) {
      let {
        files: Pe,
        onChange: Ne,
        limits: qe,
        disabled: ye
      } = ee;
      const {
        t: Ye
      } = (0, se.D)(), te = (0, Me.useRef)(null), [le, Qe] = (0, Me.useState)(null), xe = lY(qe);
      return (0, tN.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, tN.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, tN.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [tY(qe) && Ye("feedback:attachHintClips", xe), !tY(qe) && Ye("feedback:attachHintImages", xe)]
          }), (0, tN.jsx)("input", {
            ref: te,
            type: "file",
            accept: qe.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ee => {
              var Me;
              const ye = Array.from(null !== (Me = ee.target.files) && void 0 !== Me ? Me : []);
              ee.target.value = "";
              const Ye = function(ee, Pe, Ne) {
                const Me = [...ee];
                let qe = null;
                for (const ye of Pe.map(LY)) {
                  let ee = null;
                  mY(Ne, ye.type) ? 0 === ye.size ? ee = "invalid" : ye.size > Ne.maxFileBytes ? ee = "attachmentTooLarge" : Me.length >= Ne.maxFiles && (ee = "tooManyAttachments") : ee = "attachmentTypeNotAllowed", null === ee ? Me.push(ye) : qe ??= ee
                }
                return {
                  files: Me,
                  refusal: qe
                }
              }(Pe, ye, qe);
              Qe(Ye.refusal), Ne(Ye.files)
            }
          }), (0, tN.jsx)(eN.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: ye || Pe.length >= qe.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, xY.g)(te.current)
            },
            children: Ye("feedback:attach")
          })]
        }), Pe.length > 0 && (0, tN.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Pe.map(((ee, Me) => {
            return (0, tN.jsxs)(yM.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, tN.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ee.name
              }), (0, tN.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (qe = ee.size, qe >= YY ? `${(qe/YY).toFixed(1)} MB` : `${Math.max(1,Math.round(qe/1024))} KB`)
              }), (0, tN.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Ye("feedback:removeFile", {
                  name: ee.name
                }),
                onClick: () => {
                  Qe(null), Ne(Pe.filter(((ee, Pe) => Pe !== Me)))
                },
                children: (0, tN.jsx)(PN.b, {
                  name: "xmark"
                })
              })]
            }, `${Me}:${ee.name}`);
            var qe
          }))
        }), null !== le && (0, tN.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Ye(QY(le, qe), xe)
        })]
      })
    }

    function uY(ee, Pe, Ne) {
      return ee.attachmentsRefused && Pe > 0 ? "feedback:sentWithoutAttachments" : ee.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : yY[Ne]
    }

    function HY(ee) {
      let {
        onSent: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        gameState: qe
      } = (0, Le.m)(["gameState"]), ye = BP(), [Ye] = (0, Me.useState)(Oy), {
        opened: te
      } = Ye, [Qe, xe] = (0, Me.useState)(te.kind), [Re, he] = (0, Me.useState)(te.categories), [ue, Xe] = (0, Me.useState)(te.severities), [de, Ve] = (0, Me.useState)(te.text), [Fe, Se] = (0, Me.useState)(te.game), [Ze, je] = (0, Me.useState)([]), [Ke, ze] = (0, Me.useState)(!1), [We, ke] = (0, Me.useState)(null), [De, Je] = (0, Me.useState)(0), ve = (0, Me.useRef)(!0), pe = (0, Me.useRef)(!1), Ae = (0, Me.useRef)(te);
      Ae.current = {
        kind: Qe,
        categories: Re,
        severities: ue,
        text: de,
        game: Fe
      }, (0, Me.useEffect)((() => () => {
        ve.current = !1, pe.current || function(ee, Pe) {
          Pe.confirmedSends !== fy && iy(ee, Pe.opened) || cy(ee, Pe.owner)
        }(Ae.current, Ye)
      }), [Ye]);
      const ne = "bug" === Qe,
        Ue = Re[Qe],
        we = ue[Qe],
        Ee = de.trim(),
        Te = Ee.length >= ye.minTextLength,
        oe = null !== Ue && Te && !Ke,
        ge = "inGame" !== qe,
        Ge = !(0, le.isMobileApp)(),
        re = lY(ye),
        Be = async () => {
          if (null === Ue || !oe) return;
          ze(!0), ke(null);
          const ee = Fe.trim(),
            Ne = {
              kind: Qe,
              category: Ue,
              ...null === we ? {} : {
                severity: we
              },
              text: Ee,
              files: Ze,
              ...ge && "" !== ee ? {
                game: ee
              } : {}
            },
            Me = Ae.current;
          let qe;
          pe.current = !0, cy(Me, Ye.owner);
          try {
            qe = await OP(Ne)
          } catch (le) {
            console.warn("The feedback form's report threw", le), qe = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === qe.ok) return fy++, iy(By, Me) && ay(), Hq.g.showMessage({
            translationKey: uY(qe, Ze.length, Qe)
          }), void Pe();
          if (!ve.current) {
            const ee = "disabled" === qe.reason ? "feedback:disabled" : function(ee) {
              const Pe = Iy();
              return iy(By, ee) && (null === Pe || null === Cy || Pe === Cy)
            }(Me) ? "feedback:failedKept" : "feedback:failed";
            return void Hq.g.showMessage({
              translationKey: ee
            })
          }
          const te = function(ee, Pe) {
            switch (ee.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return QY(ee.refusal, Pe);
              default:
                return "feedback:failed"
            }
          }(qe, ye);
          pe.current = !1, ze(!1), ke(te)
        }, Ce = ne ? Ie.map((ee => ({
          value: ee,
          label: Ne(eY[ee])
        }))) : ie.map((ee => ({
          value: ee,
          label: Ne(PY[ee])
        })));
      return (0, tN.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, tN.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Ke,
          children: (0, tN.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, tN.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, tN.jsx)(Gy.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Ne("feedback:title"),
                options: fe.map((ee => ({
                  value: ee,
                  label: Ne(by[ee])
                }))),
                value: Qe,
                onChange: xe
              })
            }), (0, tN.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, tN.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ne("feedback:type")
              }), (0, tN.jsx)(iM.d, {
                options: Ce,
                value: null !== Ue && void 0 !== Ue ? Ue : "",
                placeholder: Ne("feedback:chooseType"),
                disabled: Ke,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ee => {
                  if (ne && "social" === ee.value) return Je(De + 1), void
                  function(ee) {
                    "inGame" === ee ? (me.h.openPage(He.k.LOBBY_LEADERBOARD), Hq.g.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : le.featureFlags.useSocialFeatures ? (me.h.openPage(He.k.SOCIAL), Hq.g.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Hq.g.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(qe);
                  he(ne ? {
                    ...Re,
                    bug: ee.value
                  } : {
                    ...Re,
                    feedback: ee.value
                  })
                }
              }, `${Qe}-${De}`)]
            }), (0, tN.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, tN.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ne(NY[Qe])
              }), (0, tN.jsx)(Gy.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Ne(NY[Qe]),
                options: ce.map((ee => ({
                  value: ee,
                  label: Ne(MY[Qe][ee])
                }))),
                value: we,
                onChange: ee => {
                  Xe({
                    ...ue,
                    [Qe]: ee
                  })
                }
              })]
            }), ge && (0, tN.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, tN.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Ne("general:game")
              }), (0, tN.jsx)(MN.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: te.game,
                placeholderText: Ne("feedback:gamePlaceholder"),
                ariaLabel: Ne("feedback:gamePlaceholder"),
                onValueChange: Se
              })]
            }), (0, tN.jsx)(MN.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: ye.maxTextLength,
              defaultValue: te.text,
              placeholderText: Ne(qY[Qe]),
              ariaLabel: Ne(qY[Qe]),
              onValueChange: Ve
            }), (0, tN.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, tN.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Te && Ne("feedback:tooShort", re), Te && null === Ue && Ne("feedback:chooseTypeToSend")]
              }), (0, tN.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${de.length} / ${ye.maxTextLength}`
              })]
            }), Ge && (0, tN.jsx)(hY, {
              files: Ze,
              onChange: je,
              limits: ye,
              disabled: Ke
            }), ne && (0, tN.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Ne("feedback:playerReportNote")
            })]
          })
        }), null !== We && (0, tN.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Ne(We, re)
        }), (0, tN.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, tN.jsx)(eN.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Be()
            },
            disabled: !oe,
            loading: Ke,
            children: Ne("feedback:send")
          })
        })]
      })
    }

    function XY() {
      const [ee, Pe] = (0, Me.useState)(0);
      return (0, Me.useEffect)((() => {
        ! function() {
          try {
            kP = WP()
          } catch (ee) {
            kP = null, console.warn("The player report's viewport wasn't read", ee)
          }
        }()
      }), []), (0, tN.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, tN.jsx)(HY, {
          onSent: () => {
            Pe((ee => ee + 1))
          }
        }, ee)
      })
    }
    var dY = Ne(4149),
      VY = Ne(4144);

    function FY() {
      me.h.close()
    }

    function SY() {
      const [ee, Pe] = (0, Me.useState)([]);
      return (0, Me.useEffect)((() => {
        let ee = !1;
        return (0, dY.b)().then((Ne => {
          ee || Pe(Ne)
        })).catch((ee => {
          console.warn("Failed to load the update logs", ee)
        })), () => {
          ee = !0
        }
      }), []), (0, tN.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, tN.jsx)("div", {
          className: "UpdateLogsContainer",
          children: ee.map(((ee, Pe) => (0, tN.jsx)(VY.c, {
            updateLog: ee,
            index: Pe,
            close: FY
          }, Pe)))
        })
      })
    }

    function ZY() {
      return Promise.all([Ne.e(110), Ne.e(196), Ne.e(197), Ne.e(142)]).then((() => Ne(44591))).then((ee => ({
        default: ee.ShaderPackCategory
      })), (ee => (console.error("Failed to load the shader pack settings", ee), {
        default: jY
      })))
    }

    function jY() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, tN.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ee("shaderPack:tabLoadFailed")
      })
    }
    const KY = (0, Me.lazy)((() => Ne.e(361).then((() => Ne(44577))).then((ee => ({
        default: ee.BloxdInformation
      }))))),
      zY = (0, Me.lazy)(ZY);

    function WY() {
      const ee = new Date,
        Pe = 6 * (ee.getMonth() + ee.getDate()) % He.x.length;
      return [...He.x, ...He.x].slice(Pe, Pe + 6)
    }

    function kY() {
      const {
        t: ee
      } = (0, se.D)(), [Pe] = (0, Me.useState)(WY);
      return (0, tN.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, tN.jsxs)("div", {
          className: "SettingBox",
          children: [(0, tN.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: ee("settingsMenu:unblockedDomainsDescription")
          }), (0, tN.jsx)("div", {
            className: "AlternativeDomainsList",
            children: Pe.map((ee => (0, tN.jsxs)(eN.e, {
              onClick: () => {
                window.open(`https://${ee}`)
              },
              children: [(0, tN.jsx)(PN.b, {
                name: "arrow-up-right-from-square"
              }), " ", ee]
            }, ee)))
          })]
        })
      })
    }
    const DY = (0, Me.memo)((function(ee) {
      let {
        tab: Pe,
        inGame: Ne,
        minChunkAddDist: qe,
        setApplySettingsCallback: ye
      } = ee;
      switch (Pe) {
        case "account":
          return (0, tN.jsx)(fM, {
            inGame: Ne
          });
        case "general":
          return (0, tN.jsx)(tq, {
            inGame: Ne
          });
        case "audio":
          return (0, tN.jsx)(sq, {});
        case "notifications":
          return (0, tN.jsx)(Kq, {});
        case "graphics":
          return (0, tN.jsx)(Cq, {
            minChunkAddDist: qe,
            getValue: ke,
            onChange: pe,
            setApplySettingsCallback: ye
          });
        case "texturePack":
          return (0, tN.jsx)(Ay.e, {});
        case "fR":
          return (0, tN.jsx)(Me.Suspense, {
            fallback: (0, tN.jsx)(NN.b, {}),
            children: (0, tN.jsx)(zY, {
              setApplySettingsCallback: ye
            })
          });
        case "controls":
          return (0, tN.jsx)(fq.e, {});
        case "crosshair":
          return (0, tN.jsx)(vy, {});
        case "controller":
          return (0, tN.jsx)(py.c, {});
        case "updateLog":
          return (0, tN.jsx)(SY, {});
        case "information":
          return (0, tN.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, tN.jsx)("div", {
              className: "SettingBox",
              children: (0, tN.jsx)(Me.Suspense, {
                fallback: null,
                children: (0, tN.jsx)(KY, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, tN.jsx)(kY, {});
        case "replayViewer":
          return (0, tN.jsx)(gy, {});
        case "developerTools":
          return (0, tN.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, tN.jsx)(lN, {
              setApplySettingsCallback: ye
            })
          });
        case "feedback":
          return (0, tN.jsx)(XY, {})
      }
    }));

    function JY(ee) {
      return ee ? "general" : "account"
    }
    const vY = new Map,
      pY = [2, 2],
      AY = (0, Me.memo)((function(ee) {
        let {
          show: Pe
        } = ee;
        const {
          gameState: Ne,
          openSettingsCategory: qe
        } = (0, Le.m)(["gameState", "openSettingsCategory"]), {
          userContext: je
        } = (0, ye.d)(), {
          t: Ke
        } = (0, se.D)(), ze = cP(), We = (0, Me.useContext)(aP.j).tabs, [De, Je] = (0, Me.useState)(null), ve = (0, Me.useRef)(null), Ae = (0, te.j)("minChunkAddDist"), Ue = "inGame" === Ne, [Ee, Te] = (0, Me.useState)({
          tab: JY(Ue),
          seq: 0
        }), oe = (0, Me.useRef)(0), [Ge, re] = (0, Me.useState)(null), fe = (0, Me.useRef)(Ge);
        fe.current = Ge;
        const [Ie, ie] = (0, Me.useState)(!1), Oe = (0, Me.useRef)(null), ce = (0, ue.k)(Re.h, (0, Re.c)()), ae = (ee, Pe, Ne) => {
          switch (ee) {
            case "replayViewer":
              return Ue;
            case "developerTools":
              return (0, Ye.c)(je);
            case "texturePack":
              return le.featureFlags.settings.canChangeTexturePack;
            case "fR":
              return le.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return le.featureFlags.useSocialFeatures || null !== je.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== de.siteUsed;
            case "controller":
              return le.featureFlags.useControllerSupport && (ce || "controller" === Pe);
            case "feedback":
              return Ne;
            default:
              return !0
          }
        }, be = Ee.tab, eP = Object.keys(Se.b).filter((ee => ae(ee, be, ze || Ie))), PP = eP.includes(be) ? be : JY(Ue), [NP, MP] = (0, Me.useState)(!1);
        if (NP !== Pe && (MP(Pe), oe.current++, Pe)) {
          const ee = Le.d.get("openSettingsCategory");
          Oe.current = ee, ie(ze);
          const Pe = (0, Ze.j)() ? vY.get(Ue) : void 0,
            Ne = null !== ee && void 0 !== ee ? ee : Pe;
          Te({
            tab: void 0 !== Ne && ae(Ne, Ne, ze) ? Ne : JY(Ue),
            seq: Ee.seq + 1
          }), re(null)
        }(0, ue.i)("toggleFullCoordinateOverlay", (() => {
          const ee = ke("showCoordinates") && ke("showChunkCoordinates") && ke("showFPS");
          pe("showCoordinates", !ee), pe("showChunkCoordinates", !ee), pe("showFPS", !ee)
        }));
        const qP = null !== De && void 0 !== De ? De : We;
        (0, Me.useEffect)((() => {
          if (Pe && null !== qP) return function(ee) {
            if (we) return () => {};
            let Pe = null,
              Ne = null;
            const Me = () => {
                var ee;
                null !== Ne && (clearTimeout(Ne), Ne = null), null === (ee = Pe) || void 0 === ee || ee.disconnect(), Pe = null
              },
              qe = () => {
                const Pe = ge(ee);
                null !== Pe && (we = !0, Me(), (0, ne.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Ce(window.location.hostname, Be(Pe))
                }))
              };
            return Ne = setTimeout((() => {
              Ne = null, qe(), we || (Pe = new MutationObserver(qe), Pe.observe(ee, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Me
          }(qP)
        }), [Pe, qP]), (0, Me.useLayoutEffect)((() => {
          null !== ve.current && (ve.current.scrollTop = 0)
        }), [Ee.seq]), (0, Me.useEffect)((() => {
          if ((0, Xe.B)(Ae)) return;
          const [ee, Pe] = (0, xe.d)(), [Ne, Me] = (0, Ve.c)(Ae), qe = (0, Fe.h)(Ae[0], ee, Ne), ye = (0, Fe.h)(Ae[1], Pe, Me);
          Qe.gameBridge.send("setChunkAddDistance", {
            horizontal: qe,
            vertical: ye
          })
        }), [Ae]);
        const yP = (0, Me.useCallback)((ee => {
            re((() => ee))
          }), []),
          YP = (0, Me.useRef)(!1),
          tP = (0, Me.useCallback)((async () => {
            const ee = fe.current;
            if (null !== ee) {
              fe.current = null, re(null), YP.current = !0;
              try {
                await ee()
              } finally {
                YP.current = !1
              }
            }
          }), []),
          lP = (0, Me.useCallback)((async ee => {
            vY.set(Ue, ee);
            const Pe = ++oe.current;
            ee !== PP && await tP(), Pe === oe.current && Te((Pe => ({
              tab: ee,
              seq: Pe.seq + 1
            })))
          }), [Ue, PP, tP]);
        return (0, Me.useEffect)((() => {
          if (null !== qe) {
            if (Le.d.set({
                openSettingsCategory: null
              }), Oe.current === qe) return Oe.current = null, void vY.set(Ue, qe);
            lP(qe)
          }
        }), [qe, Ue, lP]), (0, Me.useEffect)((() => {
          if (!Pe) return;
          const ee = me.h.registerStepBack((() => !!YP.current || null !== fe.current && (tP().then((() => {
            (0, he.x)(me.h.stack()) === He.k.SETTINGS && me.h.back()
          })), !0)));
          return () => {
            ee(), tP()
          }
        }), [Pe, tP]), Pe ? (0, tN.jsx)(bP.d, {
          tabs: eP.map((ee => ({
            value: ee,
            icon: Se.b[ee].icon,
            label: Ke(Se.b[ee].displayName)
          }))),
          value: PP,
          ariaLabel: Ke("general:settings"),
          swipeable: !0,
          tabsRef: Je,
          tallTabs: !0,
          onChange: ee => {
            lP(ee)
          },
          children: (0, tN.jsx)("div", {
            ref: ve,
            className: "SettingsMenu",
            children: (0, tN.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, tN.jsx)(DY, {
                tab: PP,
                inGame: Ue,
                minChunkAddDist: null !== Ae && void 0 !== Ae ? Ae : pY,
                setApplySettingsCallback: yP
              }, PP), null !== Ge && (0, tN.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, tN.jsx)(eN.e, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    tP()
                  },
                  children: Ke("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var nY = Ne(4883);

    function UY() {
      const {
        userContext: ee
      } = (0, ye.d)(), [Pe] = (0, Me.useState)(nY.f);
      return (0, tN.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, tN.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, tN.jsx)("div", {
          className: MM()("CharacterCustomisationLoadingFigure", {
            CharacterCustomisationLoadingJsCanvas: Pe
          }),
          children: (0, tN.jsx)(nY.b, {
            outfit: ee.getPlayerCosmetics()
          })
        })]
      })
    }
    var wY = Ne(4907),
      EY = Ne(3300),
      TY = Ne(5338);
    const oY = (0, Me.lazy)((() => (0, wY.e)((ee => ee.loadCharacterCustomisationUI()), (ee => ee.CharacterCustomisationUI)))),
      gY = "openCustomisationTab";

    function GY() {
      const {
        t: ee
      } = (0, se.D)(), {
        userContext: Pe
      } = (0, ye.d)(), Ne = (0, bP.f)(), {
        pageTabs: qe
      } = (0, Me.useContext)(aP.j), Ye = (0, tN.jsxs)(mN.LinkPreserveSearch, {
        className: "CharCustomisationViewProfile",
        to: (0, hN.j)({
          name: Pe.getPlayerName()
        }),
        onClick: () => {
          me.h.close()
        },
        children: [(0, tN.jsx)(PN.b, {
          name: "arrow-up-right-from-square"
        }), " ", ee("profileCard:viewProfile")]
      });
      return "sideways" !== Ne || qe ? Ye : (0, tN.jsx)(aP.h, {
        children: Ye
      })
    }

    function rY(ee) {
      var Pe, Ne, qe;
      let {
        show: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), {
        userContext: le
      } = (0, ye.d)(), Qe = (0, CN.usePurchasesAllowed)(), xe = (0, Me.useRef)(null);
      var Re, Le;
      le !== YP.NULL_USER_CONTEXT && (null === (Pe = xe.current) || void 0 === Pe ? void 0 : Pe.whamm) !== le.whamm && (xe.current = {
        whamm: le.whamm,
        mountKey: (null !== (Re = null === (Le = xe.current) || void 0 === Le ? void 0 : Le.mountKey) && void 0 !== Re ? Re : -1) + 1
      });
      const [me, he] = (0, Me.useState)("characters"), [Xe, de] = (0, Me.useState)({
        tab: "characters",
        seq: 0
      }), Ve = ee => {
        de((Pe => ({
          tab: ee,
          seq: Pe.seq + 1
        })))
      };
      (0, ue.i)(gY, Ve);
      const Fe = null !== (0, TY.f)(),
        Se = le.getOwnedCosmeticPacks(),
        Ze = He.Pb.filter((ee => "pet" === ee || "aura" === ee || "hands" === ee || "walk" === ee ? Fe || (0, EY.r)(ee).some((Pe => Pe !== `${ee}_none` && (0, EY.C)(ee, Pe, Se))) : "cape" !== ee && "nameColour" !== ee || ((0, FN.d)(le.getPlayerRanks()) || Qe || "cape" === ee && (0, EY.r)(ee).some((Pe => !(0, EY.t)(ee, Pe) && (0, EY.C)(ee, Pe, Se)))))).join(),
        je = (0, Me.useMemo)((() => Ze.split(",")), [Ze]);
      return Ye ? (0, tN.jsx)(bP.d, {
        tabs: je.map((ee => ({
          value: ee,
          icon: He.B[ee],
          label: te(He.F[ee])
        }))),
        value: me,
        ariaLabel: te("general:customize"),
        reselectable: !0,
        onChange: Ve,
        children: (0, tN.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, tN.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, Mq.i)() && (0, tN.jsx)(GY, {}), (0, tN.jsx)(Me.Suspense, {
              fallback: (0, tN.jsx)(UY, {}),
              children: (0, tN.jsx)(oY, {
                sections: je,
                jump: Xe,
                onSectionShown: he
              }, null !== (Ne = null === (qe = xe.current) || void 0 === qe ? void 0 : qe.mountKey) && void 0 !== Ne ? Ne : 0)
            })]
          })
        })
      }) : null
    }
    var BY = Ne(38885),
      CY = Ne(7031),
      fY = Ne(6428),
      IY = Ne(6528),
      iY = Ne(12764),
      OY = Ne(38890),
      cY = Ne(38901),
      aY = Ne(2814),
      bY = Ne(7976);

    function et(ee) {
      let {
        item: Pe,
        size: Ne
      } = ee;
      const {
        image: Me,
        schematicId: qe,
        imageColour: ye
      } = Pe;
      if (qe) return (0, tN.jsx)("div", {
        className: "ShopSchematic",
        style: Ne && {
          width: `${Ne.width}rem`,
          height: `${Ne.height}rem`
        },
        children: (0, tN.jsx)(bY.d, {
          game: {
            schematicId: qe
          }
        })
      });
      var Ye, te, le;
      if ((0, aY.e)(Me)) return Ne ? (0, tN.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Ne.width}rem`,
          height: "0",
          minHeight: `${Ne.height}rem`
        },
        children: (0, tN.jsx)(aY.c, {
          itemName: Me,
          amount: null !== (Ye = Pe.amount) && void 0 !== Ye ? Ye : 0,
          amountFontSize: Ne.height / 4 + "rem",
          enchantmentTier: null === (te = Pe.enchant) || void 0 === te ? void 0 : te.tier
        })
      }) : (0, tN.jsx)(aY.c, {
        itemName: Me,
        amount: 0,
        enchantmentTier: null === (le = Pe.enchant) || void 0 === le ? void 0 : le.tier
      });
      const se = Me.slice(-4);
      return ".jpg" === se || ".png" === se ? (0, tN.jsx)(Pt, {
        image: Me,
        width: null === Ne || void 0 === Ne ? void 0 : Ne.width
      }) : (0, tN.jsx)(PN.b, {
        name: Me,
        className: "SelectedItemImage",
        style: {
          color: ye
        }
      })
    }

    function Pt(ee) {
      let {
        image: Pe,
        width: Ne
      } = ee;
      const {
        gameNameWithVariation: Me
      } = (0, cM.m)("connectedGame"), qe = Pe.endsWith(".jpg");
      return (0, tN.jsx)("img", {
        className: MM()({
          ShopPixelImage: !qe
        }),
        style: void 0 === Ne ? void 0 : {
          width: `${qe?1.6*Ne:Ne}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,VN.Qb)(Me)}/${Pe}`,
        alt: Pe,
        draggable: !1
      })
    }
    var Nt = Ne(2897),
      Mt = Ne(38707),
      qt = Ne(2610),
      yt = Ne(38911),
      Yt = Ne(1600),
      tt = Ne(2315),
      lt = Ne(12855),
      st = Ne(4277),
      Qt = Ne(4280),
      xt = Ne(38918);
    const Rt = [{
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

    function Lt(ee) {
      for (const {
          threshold: Pe,
          suffix: Ne
        }
        of Rt)
        if (ee >= Pe) {
          const Me = ee / Pe;
          return Me >= 100 ? `${Math.floor(Me)}${Ne}` : Me >= 10 ? `${Me.toFixed(1).replace(/\.0$/,"")}${Ne}` : `${Me.toFixed(2).replace(/\.?0+$/,"")}${Ne}`
        } return String(ee)
    }
    const mt = {
        normal: "0.8em",
        big: "1em"
      },
      ht = (0, Me.memo)((function(ee) {
        let {
          item: Pe,
          amount: Ne = 0,
          size: Me = "normal",
          tier: qe = null
        } = ee;
        return (0, tN.jsx)("div", {
          className: MM()("SmpSlot", `SmpSlot-${Me}`),
          children: Pe && (0, tN.jsx)(aY.c, {
            itemName: Pe,
            amount: Ne > 1 ? Ne : 0,
            amountFontSize: mt[Me],
            enchantmentTier: qe
          })
        })
      }));

    function ut(ee) {
      let {
        enchant: Pe
      } = ee;
      const Ne = Pe ? (0, OY.k)(Pe.enchantments) : [];
      return 0 === Ne.length ? null : (0, tN.jsx)("small", {
        className: "SmpEnchantments",
        children: Ne.map((ee => {
          let [Ne, Me] = ee;
          return (0, tN.jsxs)("span", {
            children: [(0, tN.jsx)(qt.b, {
              text: [{
                icon: (0, OY.e)(Ne, null === Pe || void 0 === Pe ? void 0 : Pe.enchantmentData)
              }]
            }), (0, OY.g)(Ne, Me)]
          }, Ne)
        }))
      })
    }

    function Ht(ee) {
      let {
        amount: Pe,
        exact: Ne = !1,
        className: Me
      } = ee;
      return (0, tN.jsxs)("span", {
        className: MM()("SmpGold", Me),
        children: [(0, tN.jsx)("span", {
          className: "SmpCoin",
          children: (0, tN.jsx)(aY.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Ne ? Pe.toLocaleString("en-US") : Lt(Pe)]
      })
    }

    function Xt(ee) {
      let {
        className: Pe,
        children: Ne
      } = ee;
      return (0, tN.jsx)(yM.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: Pe,
        children: Ne
      })
    }

    function dt(ee) {
      let {
        className: Pe,
        children: Ne,
        ...Me
      } = ee;
      return (0, tN.jsx)(yM.e, {
        ...Me,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: Pe,
        children: Ne
      })
    }

    function Vt(ee) {
      let {
        count: Pe = 5,
        grid: Ne = !1
      } = ee;
      return (0, tN.jsx)("div", {
        className: Ne ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Pe
        }, ((ee, Pe) => (0, tN.jsxs)(Xt, {
          className: MM()(Ne ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, tN.jsx)("div", {
            className: MM()("SmpSlot", Ne ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, tN.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, tN.jsx)("b", {}), (0, tN.jsx)("small", {})]
          }), (0, tN.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Pe)))
      })
    }

    function Ft(ee) {
      let {
        title: Pe,
        children: Ne
      } = ee;
      return (0, tN.jsxs)(yM.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, tN.jsx)("b", {
          children: Pe
        }), Ne && (0, tN.jsx)("small", {
          children: Ne
        })]
      })
    }

    function St(ee) {
      let {
        entry: Pe
      } = ee;
      return (0, tN.jsx)(Ft, {
        title: (0, tN.jsx)(qt.b, {
          text: Pe.item.customTitle
        }),
        children: (0, tN.jsx)(qt.b, {
          text: Pe.item.description
        })
      })
    }

    function Zt(ee) {
      return 0 === ee.options.length ? null : (0, tN.jsx)(Gy.d, {
        ...ee,
        className: MM()("SmpChoice", ee.className),
        reselectable: !0
      })
    }

    function jt() {
      return (0, tN.jsx)("span", {
        className: "SmpLoader",
        children: (0, tN.jsx)(NN.b, {})
      })
    }

    function Kt(ee) {
      let {
        value: Pe,
        onChange: Ne,
        min: qe = 1,
        max: ye,
        step: Ye = 1,
        label: te
      } = ee;
      const le = (0, Me.useRef)(null),
        se = (0, Me.useRef)(Pe);
      se.current = Pe;
      const [Qe, xe] = (0, Me.useState)(null), Re = ee => Math.max(qe, Math.min(ye, Math.floor(ee))), Le = ee => {
        const Pe = se.current,
          Me = "function" === typeof Ye ? Ye(Pe, ee) : Ye,
          qe = Re(Pe + Me * ee);
        se.current = qe, Ne(qe)
      };
      (0, Me.useEffect)((() => {
        if (null === Qe) return;
        let ee;
        const Pe = () => {
            xe(null)
          },
          Ne = setTimeout((() => {
            ee = setInterval((() => {
              Le(Qe);
              const ee = se.current;
              (Qe > 0 ? ee >= ye : ee <= qe) && Pe()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Pe), window.addEventListener("pointercancel", Pe), window.addEventListener("blur", Pe), () => {
          clearTimeout(Ne), clearInterval(ee), window.removeEventListener("pointerup", Pe), window.removeEventListener("pointercancel", Pe), window.removeEventListener("blur", Pe)
        }
      }), [Qe]), (0, Me.useEffect)((() => {
        const ee = le.current;
        ee && document.activeElement !== ee && ee.value !== String(Pe) && (ee.value = String(Pe))
      }), [Pe]), (0, Me.useEffect)((() => {
        const ee = le.current;
        if (!ee) return;
        const Pe = () => {
          ee.value = String(se.current)
        };
        return ee.addEventListener("blur", Pe), () => {
          ee.removeEventListener("blur", Pe)
        }
      }), []);
      const me = ee => (0, tN.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ee>0?"More":"Less"} ${te}`,
        disabled: ee > 0 ? Pe >= ye : Pe <= qe,
        onPointerDown: Pe => {
          0 === Pe.button && (Le(ee), xe(ee))
        },
        onKeyDown: Pe => {
          "Enter" !== Pe.key && " " !== Pe.key || Le(ee)
        },
        onContextMenu: ee => {
          ee.preventDefault()
        },
        children: ee > 0 ? "+" : "\u2212"
      });
      return (0, tN.jsxs)("div", {
        className: "SmpStepper",
        children: [me(-1), (0, tN.jsx)(MN.b, {
          className: "SmpStepperInput",
          domRef: le,
          defaultValue: String(Pe),
          ariaLabel: te,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ee => {
            const Pe = ee.replace(/[^\d]/g, "");
            le.current && Pe !== ee && (le.current.value = Pe), "" !== Pe && Ne(Re(Number(Pe)))
          }
        }), me(1)]
      })
    }

    function zt(ee) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ee))) - 1))
    }
    var Wt = Ne(38923),
      kt = Ne(792);
    const Dt = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    kt.r, VN.zc.length;
    new Map;
    var Jt = Ne(6316);

    function vt(ee, Pe) {
      var Ne;
      return Pe && (null === (Ne = ee[Pe]) || void 0 === Ne ? void 0 : Ne.smp) || null
    }

    function pt(ee, Pe) {
      const Ne = [];
      for (const qe of (0, xt.m)(ee)) {
        var Me;
        const ye = ee[qe];
        (null === (Me = ye.smp) || void 0 === Me ? void 0 : Me.kind) === Pe && Ne.push({
          key: qe,
          item: ye,
          meta: ye.smp
        })
      }
      return Ne
    }

    function At(ee, Pe) {
      var Ne;
      return null !== (Ne = pt(ee, Pe)[0]) && void 0 !== Ne ? Ne : null
    }
    const nt = "50% 0% 50% 0%",
      Ut = [{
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

    function wt(ee) {
      const Pe = ee - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Ne,
          suffix: Me
        }
        of Ut)
        if (Pe >= Ne) return `${Math.floor(Pe/Ne)}${Me}`;
      return "<1s"
    }

    function Et(ee) {
      const Pe = ee.map(iY.d),
        Ne = [];
      return Pe.forEach(((ee, Me) => {
        const qe = function(ee) {
            const Pe = ee.match(/\d+/);
            return Pe ? Number(Pe[0]) : 0
          }(ee),
          ye = Me === Pe.length - 1;
        (ye || 1 === qe || 10 === qe || 100 === qe) && Ne.push({
          label: ee,
          quantity: qe,
          isAll: ye
        })
      })), Ne
    }
    let Tt = null;

    function ot(ee, Pe) {
      const Ne = Pe.trim().toLowerCase();
      if (!Ne) return [];
      const Me = ee => {
          if (ee === Ne) return 0;
          if (ee.startsWith(Ne)) return 1;
          const Pe = ee.indexOf(Ne);
          return -1 === Pe ? -1 : 2 + Pe
        },
        qe = [];
      for (const te of ee) {
        const ee = [Me(te.lowerLabel), Me(te.lowerName)].filter((ee => -1 !== ee));
        ee.length && qe.push({
          item: te,
          rank: Math.min(...ee)
        })
      }
      if (qe.length > 0) return qe.sort(((ee, Pe) => ee.rank - Pe.rank)).map((ee => ee.item));
      const ye = [...Ne],
        Ye = ee => {
          let Pe = 0;
          for (const Ne of ye) {
            if (Pe = ee.indexOf(Ne, Pe), -1 === Pe) return !1;
            Pe++
          }
          return !0
        };
      return ee.filter((ee => Ye(ee.lowerLabel) || Ye(ee.lowerName)))
    }

    function gt(ee, Pe) {
      var Ne;
      return null !== (Ne = null === ee || void 0 === ee ? void 0 : ee[Pe]) && void 0 !== Ne ? Ne : Pe
    }

    function Gt(ee, Pe) {
      const Ne = ee.userInput;
      return void 0 !== Pe && "dropdown" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && Ne.dropdownOptions.map(iY.d).includes(Pe) ? Pe : function(ee) {
        const Pe = ee.userInput;
        if ("dropdown" !== (null === Pe || void 0 === Pe ? void 0 : Pe.type) || 0 === Pe.dropdownOptions.length) return null;
        const Ne = Pe.dropdownOptions.map(iY.d);
        return Pe.initialValue && Ne.includes(Pe.initialValue) ? Pe.initialValue : Ne[Ne.length - 1]
      }(ee)
    }

    function rt(ee) {
      return void 0 === ee ? "" : JSON.stringify(ee)
    }
    const Bt = (0, Me.createContext)(null);

    function Ct() {
      return (0, Me.useContext)(Bt)
    }
    var ft = Ne(5523);
    const It = (0, Me.memo)((function(ee) {
        let {
          name: Pe,
          label: Ne,
          onPick: Me
        } = ee;
        return (0, tN.jsxs)(dt, {
          className: "SmpCatalogueTile",
          title: Ne,
          onClick: () => {
            Me(Pe)
          },
          children: [(0, tN.jsx)(ht, {
            item: Pe,
            size: "big"
          }), (0, tN.jsx)("span", {
            children: Ne
          })]
        })
      })),
      it = (0, Me.memo)((function(ee) {
        let {
          items: Pe,
          query: Ne,
          onPick: qe
        } = ee;
        const {
          t: ye
        } = (0, se.D)(), [Ye, te] = (0, Me.useState)(new Set), le = (0, Me.useMemo)((() => function(ee) {
          const Pe = new Map;
          for (const Ne of ee) {
            let ee = Pe.get(Ne.category);
            ee || (ee = [], Pe.set(Ne.category, ee)), ee.push(Ne)
          }
          return [...Dt, "other"].filter((ee => Pe.has(ee))).map((ee => ({
            category: ee,
            items: Pe.get(ee)
          })))
        }(Pe)), [Pe]), Qe = (0, Me.useMemo)((() => ot(Pe, Ne).slice(0, 60)), [Pe, Ne]);
        return Ne.trim() ? 0 === Qe.length ? (0, tN.jsx)(Ft, {
          title: ye("smpShop:noItemsFound", {
            query: Ne.trim()
          }),
          children: ye("smpShop:tryShorterName")
        }) : (0, tN.jsx)(ft.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: nt,
          observerUpdateDeps: [Ne],
          children: Qe.map((ee => (0, tN.jsx)(It, {
            name: ee.name,
            label: ee.label,
            onPick: qe
          }, ee.name)))
        }) : (0, tN.jsx)(tN.Fragment, {
          children: le.map((ee => {
            let {
              category: Pe,
              items: Ne
            } = ee;
            const Me = Ye.has(Pe) || Ne.length <= 48,
              le = Me ? Ne : Ne.slice(0, 48);
            return (0, tN.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, tN.jsxs)("h4", {
                children: [ye("other" === Pe ? "smpShop:otherItems" : `creativeInventory:${Pe}`), !Me && (0, tN.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    te(new Set([...Ye, Pe]))
                  },
                  children: ye("smpShop:showAll", {
                    count: Ne.length
                  })
                })]
              }), (0, tN.jsx)(ft.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: nt,
                observerUpdateDeps: [Me],
                children: le.map((ee => (0, tN.jsx)(It, {
                  name: ee.name,
                  label: ee.label,
                  onPick: qe
                }, ee.name)))
              })]
            }, Pe)
          }))
        })
      }));

    function Ot(ee, Pe) {
      const {
        searched: Ne,
        shown: qe,
        searchFor: ye,
        loading: Ye
      } = function(ee, Pe) {
        var Ne;
        const qe = Ct(),
          [ye, Ye] = (0, Me.useState)(void 0),
          te = (0, Me.useRef)(void 0),
          le = (0, Me.useRef)(0),
          se = (0, Me.useRef)(void 0),
          Qe = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.meta.item) && void 0 !== Ne ? Ne : null,
          xe = !!ee && qe.isPending(ee.key);
        (0, Me.useEffect)((() => {
          if (!ee || xe || !Pe || void 0 === ye || ye === Qe) return;
          const Ne = ye === te.current && qe.gaveUpAt(ee.key) > le.current && se.current !== ye;
          (ye !== te.current || Ne) && qe.act(ee.key, null !== ye && void 0 !== ye ? ye : "*", Ne) && (Ne && (se.current = ye), te.current = ye, le.current = Date.now())
        }), [ee, xe, Pe, ye, Qe, qe]);
        const Re = (0, Me.useCallback)((ee => {
            te.current = void 0, se.current = void 0, Ye(ee)
          }), []),
          Le = void 0 !== ye && ye !== Qe && (xe || te.current !== ye);
        return {
          searched: Qe,
          shown: Le ? ye : Qe,
          searchFor: Re,
          loading: Le || xe || null !== Qe && !Pe
        }
      }(ee, Pe), te = (0, Me.useMemo)((() => function() {
        var ee;
        let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const qe = `${(0,Jt.h)()}\x1f${Pe.join("\x1e")}\x1f${Ne.join("\x1e")}\x1f${JSON.stringify(Me)}`;
        if ((null === (ee = Tt) || void 0 === ee ? void 0 : ee.key) === qe) return Tt.items;
        const ye = new Set(Ne),
          Ye = new Set,
          te = [],
          le = (ee, Pe) => {
            var Ne;
            if (!ee || Ye.has(ee) || ye.has(ee)) return;
            Ye.add(ee);
            const qe = null !== (Ne = Me[ee]) && void 0 !== Ne ? Ne : ee;
            te.push({
              name: ee,
              label: qe,
              lowerLabel: qe.toLowerCase(),
              lowerName: ee.toLowerCase(),
              category: Pe
            })
          };
        for (const Qe of (0, Wt.creativeItemIds)()) {
          var se;
          (0, Wt.itemIsDisabled)(Qe, !0, !0, !1) || (0, Wt.showOnlyInCreativeSearch)(Qe) || le((0, Jt.d)(Qe), null !== (se = (0, Wt.creativeCategoryOf)(Qe)) && void 0 !== se ? se : "other")
        }
        for (const Qe of Pe) le(Qe, "other");
        return Tt = {
          key: qe,
          items: te
        }, te
      }(null === ee || void 0 === ee ? void 0 : ee.meta.extra, null === ee || void 0 === ee ? void 0 : ee.meta.excluded, null === ee || void 0 === ee ? void 0 : ee.meta.names)), [null === ee || void 0 === ee ? void 0 : ee.meta.extra, null === ee || void 0 === ee ? void 0 : ee.meta.excluded, null === ee || void 0 === ee ? void 0 : ee.meta.names]), [le, se] = (0, Me.useState)(""), [Qe, xe] = (0, Me.useState)(0), [Re, Le] = (0, Me.useState)("recent"), me = (0, Me.useCallback)((ee => {
        se(""), xe((ee => ee + 1)), ye(ee)
      }), [ye]), he = "browse" === Re || "" !== le.trim();
      return {
        searched: Ne,
        shown: qe,
        searchFor: ye,
        loading: Ye,
        catalogue: te,
        names: null === ee || void 0 === ee ? void 0 : ee.meta.names,
        query: le,
        setQuery: se,
        searchBoxKey: Qe,
        pickItem: me,
        setView: Le,
        browsing: he
      }
    }

    function ct(ee) {
      let {
        browser: Pe,
        children: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)(), qe = Ct();
      return (0, tN.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, tN.jsx)("div", {
          className: "SmpSearch",
          children: (0, tN.jsx)(MN.b, {
            className: "SmpSearchInput",
            placeholderText: Me("smpShop:searchPlaceholder"),
            defaultValue: Pe.query,
            onValueChange: ee => {
              Pe.setQuery(ee), Pe.searched && ee.trim() && Pe.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ee = ot(Pe.catalogue, Pe.query)[0];
              ee ? Pe.pickItem(ee.name) : Pe.query.trim() && qe.notify(Me("smpShop:noItemsFound", {
                query: Pe.query.trim()
              }))
            }
          }, Pe.searchBoxKey)
        }), Ne]
      })
    }

    function bt(ee) {
      let {
        browser: Pe,
        recentLabel: Ne,
        children: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, tN.jsx)(Zt, {
          options: [{
            value: "recent",
            label: Ne
          }, {
            value: "browse",
            label: qe("smpShop:browseItems")
          }],
          value: Pe.browsing ? "browse" : "recent",
          onChange: Pe.setView,
          ariaLabel: qe("smpShop:show")
        }), !Pe.browsing && Me]
      })
    }

    function el(ee) {
      let {
        item: Pe,
        names: Ne,
        summary: Me,
        onBack: qe,
        children: ye
      } = ee;
      const {
        t: Ye
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, tN.jsx)(eN.d, {
          className: "SmpBackButton",
          onClick: qe,
          children: Ye("general:back")
        }), (0, tN.jsx)(ht, {
          item: Pe,
          size: "big"
        }), (0, tN.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, tN.jsx)("b", {
            children: gt(Ne, Pe)
          }), Me && (0, tN.jsx)("small", {
            children: Me
          })]
        }), ye]
      })
    }

    function Pl(ee) {
      let {
        browser: Pe,
        className: Ne,
        action: Me,
        above: qe,
        list: ye,
        summary: Ye,
        recentLabel: te,
        listControls: le,
        onBack: se
      } = ee;
      return (0, tN.jsxs)("div", {
        className: MM()("SmpScreen", Ne),
        children: [(0, tN.jsx)(ct, {
          browser: Pe,
          children: Me
        }), Pe.shown && (0, tN.jsx)(el, {
          item: Pe.shown,
          names: Pe.names,
          summary: !Pe.loading && Ye,
          onBack: () => {
            null === se || void 0 === se || se(), Pe.searchFor(null)
          },
          children: le
        }), qe, Pe.shown ? ye : (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(bt, {
            browser: Pe,
            recentLabel: te,
            children: le
          }), Pe.browsing ? (0, tN.jsx)(it, {
            items: Pe.catalogue,
            query: Pe.query,
            onPick: Pe.pickItem
          }) : ye]
        })]
      })
    }

    function Nl(ee, Pe) {
      const Ne = ee.map((ee => {
        let {
          meta: Pe
        } = ee;
        return Pe.pricePerItem
      }));
      return "min" === Pe ? Math.min(...Ne) : Math.max(...Ne)
    }
    var Ml = Ne(10182);
    const ql = (0, Me.memo)((function(ee) {
      var Pe, Ne, Me;
      const {
        t: qe
      } = (0, se.D)(), ye = null === ee.seller, Ye = ee.quantity * ee.pricePerItem;
      return (0, tN.jsxs)(Xt, {
        className: ee.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, tN.jsx)(ht, {
          item: ee.item,
          amount: ee.quantity,
          size: ee.grid ? "big" : "normal",
          tier: null !== (Pe = null === (Ne = ee.enchant) || void 0 === Ne ? void 0 : Ne.tier) && void 0 !== Pe ? Pe : null
        }), (0, tN.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, tN.jsx)("b", {
            children: (0, tN.jsx)(qt.b, {
              text: null !== (Me = ee.title) && void 0 !== Me ? Me : `${ee.quantity}x ${ee.item}`
            })
          }), (0, tN.jsx)(ut, {
            enchant: ee.enchant
          }), (0, tN.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, tN.jsx)("span", {
              children: ye ? qe("smpShop:you") : (0, tN.jsx)(qt.b, {
                text: [{
                  entityName: ee.seller
                }]
              })
            }), (0, tN.jsx)("span", {
              children: qe("smpShop:timeLeft", {
                time: wt(ee.expiresAt)
              })
            })]
          })]
        }), (0, tN.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, tN.jsx)(Ht, {
            amount: ee.pricePerItem
          }), (0, tN.jsx)("small", {
            children: qe("smpShop:each")
          })]
        }), (0, tN.jsx)(eN.e, {
          className: "SmpBuyButton",
          disabled: ye || !ee.canAfford && !ee.busy,
          loading: ee.busy,
          onClick: () => {
            ee.onBuy(ee.itemKey)
          },
          children: ye ? qe("smpShop:yours") : (0, tN.jsx)(Ht, {
            amount: Ye
          })
        })]
      })
    }));

    function yl(ee) {
      let {
        view: Pe,
        onChange: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, tN.jsx)(Gy.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Me("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, tN.jsx)(PN.b, {
            name: "list"
          }),
          ariaLabel: Me("smpShop:listView")
        }, {
          value: "grid",
          label: (0, tN.jsx)(PN.b, {
            name: "grid-2"
          }),
          ariaLabel: Me("smpShop:gridView")
        }],
        value: Pe,
        onChange: Ne
      })
    }

    function Yl(ee) {
      let {
        entries: Pe,
        view: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)(), qe = Ct(), ye = "grid" === Ne;
      return (0, tN.jsxs)(tN.Fragment, {
        children: [!ye && (0, tN.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, tN.jsx)("span", {}), (0, tN.jsx)("span", {
            children: Me("smpShop:columnItem")
          }), (0, tN.jsx)("span", {
            children: Me("smpShop:columnPriceEach")
          }), (0, tN.jsx)("span", {
            children: Me("smpShop:columnTotal")
          })]
        }), (0, tN.jsx)(ft.d, {
          lazyLoadedClassName: ye ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nt,
          observerUpdateDeps: [Pe.length],
          children: Pe.map((ee => {
            let {
              key: Pe,
              item: Ne,
              meta: Me
            } = ee;
            const Ye = Me.quantity * Me.pricePerItem;
            return (0, tN.jsx)(ql, {
              itemKey: Pe,
              item: Me.item,
              title: Ne.customTitle,
              quantity: Me.quantity,
              pricePerItem: Me.pricePerItem,
              seller: Me.seller,
              expiresAt: Me.expiresAt,
              enchant: Ne.enchant,
              busy: qe.isPending(Pe) || null !== Me.seller && !1 === Ne.canBuy,
              canAfford: qe.canAfford(Ne, Ye),
              grid: ye,
              onBuy: qe.act
            }, Pe)
          }))
        }, Ne)]
      })
    }
    const tl = [1, 10, 100],
      ll = [1, 10, 100, 999];

    function sl(ee) {
      var Pe, Ne, qe, ye, Ye, te, le, Qe, xe, Re;
      const {
        t: Le
      } = (0, se.D)(), me = Ct(), {
        creator: he,
        mode: ue
      } = ee, [He, Xe] = (0, Me.useState)(null !== (Pe = null === he || void 0 === he ? void 0 : he.meta.item) && void 0 !== Pe ? Pe : null), [de, Ve] = (0, Me.useState)(1), [Fe, Se] = (0, Me.useState)(0), [Ze, je] = (0, Me.useState)(""), [Ke, ze] = (0, Me.useState)(0), We = (0, Me.useRef)(He), ke = (0, Me.useRef)(!1), [De, Je] = (0, Me.useState)(!1), ve = null !== (Ne = null === he || void 0 === he ? void 0 : he.meta.item) && void 0 !== Ne ? Ne : null, pe = null !== (qe = null === he || void 0 === he ? void 0 : he.meta.owned) && void 0 !== qe ? qe : 0;
      (0, Me.useEffect)((() => {
        ee.searching || null === ve || ve === We.current || (We.current = ve, ke.current = !1, Xe(ve), Se(0), Ve("list" === ue ? Math.max(1, pe) : 1))
      }), [ve, ee.searching]);
      const Ae = !!he && !!He && he.meta.item === He,
        ne = Ae ? he.meta.owned : null !== (ye = null === (Ye = ee.inventory) || void 0 === Ye || null === (te = Ye.find((ee => ee.item === He))) || void 0 === te ? void 0 : te.quantity) && void 0 !== ye ? ye : 0,
        Ue = "list" === ue ? Math.max(1, ne) : 45954,
        we = null !== (le = ee.prices[0]) && void 0 !== le ? le : null,
        Ee = ee.prices.length ? Math.round(ee.prices.reduce(((ee, Pe) => ee + Pe), 0) / ee.prices.length) : null,
        Te = null === (Qe = ee.inventory) || void 0 === Qe || null === (xe = Qe.find((ee => ee.item === He))) || void 0 === xe ? void 0 : xe.sellPrice;
      (0, Me.useEffect)((() => {
        var ee;
        Ae && (Ve((ee => "list" === ue ? Math.min(Math.max(1, ee), Math.max(1, ne)) : ee)), ke.current || Se(null !== (ee = null !== we && void 0 !== we ? we : Ee) && void 0 !== ee ? ee : Math.max(1, null !== Te && void 0 !== Te ? Te : 1)))
      }), [Ae, ne, He, we, Ee]);
      const oe = ee => {
          ke.current = !0, Se(ee)
        },
        ge = Pe => {
          var Ne, Me, qe;
          We.current = Pe, ke.current = !1, Je(!1), je(""), ze((ee => ee + 1)), Xe(Pe), Se(0), Ve("list" === ue && null !== (Ne = null === (Me = ee.inventory) || void 0 === Me || null === (qe = Me.find((ee => ee.item === Pe))) || void 0 === qe ? void 0 : qe.quantity) && void 0 !== Ne ? Ne : 1), (null === he || void 0 === he ? void 0 : he.meta.item) !== Pe && ee.onPickItem(Pe)
        },
        Ge = de * Fe,
        re = "list" === ue && null !== he && void 0 !== he && he.meta.fee ? function(ee, Pe) {
          const Ne = Math.max(0, Pe - ee.taxFreeAllowance);
          return Math.ceil(Math.round(Ne * ee.rate * 1e6) / 1e6)
        }(he.meta.fee, Ge) : 0,
        Be = !!he && me.isPending(he.key),
        Ce = Ae && !ee.searching && de >= 1 && Fe >= 1 && ("order" === ue || ne >= de) && !Be,
        fe = !!He && !Ae && !ee.searching && de >= 1 && Fe >= 1,
        Ie = () => {
          Ce ? me.act(he.key, `${de}|${Fe}`) : fe && (ee.onPickItem(He), Je(!0))
        };
      (0, Me.useEffect)((() => {
        De && Ae && !ee.searching && (Je(!1), Ie())
      }), [De, Ae, ee.searching]);
      const ie = !!He && !Ae && (ee.searching || De),
        Oe = He ? gt(ee.names, He) : "",
        ce = (0, Me.useMemo)((() => ot(ee.catalogue, Ze).slice(0, 8)), [ee.catalogue, Ze]),
        ae = ("list" === ue ? tl.filter((ee => ee < ne)) : ll).map((ee => ({
          value: ee,
          label: String(ee)
        })));
      "list" === ue && ne > 0 && ae.push({
        value: ne,
        label: Le("smpShop:all", {
          count: ne
        })
      });
      const be = [];
      return null !== we && (we > 1 && be.push({
        value: we - 1,
        label: Le("smpShop:undercut", {
          price: Lt(we - 1)
        })
      }), be.push({
        value: we,
        label: Le("smpShop:lowest", {
          price: Lt(we)
        })
      })), null !== Ee && Ee !== we && be.push({
        value: Ee,
        label: Le("smpShop:average", {
          price: Lt(Ee)
        })
      }), (0, tN.jsxs)(yM.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, tN.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, tN.jsx)("b", {
            children: Le("list" === ue ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, tN.jsx)(dt, {
            className: "SmpIconButton",
            "aria-label": Le("smpShop:close"),
            onClick: ee.onClose,
            children: (0, tN.jsx)(PN.b, {
              name: "xmark"
            })
          })]
        }), "list" === ue && (0, tN.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Re = ee.inventory) && void 0 !== Re && Re.length ? ee.inventory.map((ee => {
            let {
              item: Pe,
              quantity: Ne
            } = ee;
            return (0, tN.jsx)(dt, {
              title: Pe,
              className: MM()("SmpPickerSlot", {
                SmpPickerSlotOn: Pe === He
              }),
              onClick: () => {
                ge(Pe)
              },
              children: (0, tN.jsx)(ht, {
                item: Pe,
                amount: Ne
              })
            }, Pe)
          })) : (0, tN.jsx)("span", {
            className: "SmpMuted",
            children: Le("smpShop:nothingToList")
          })
        }), ("list" === ue || !He) && (0, tN.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, tN.jsx)(MN.b, {
            className: "SmpSearchInput",
            placeholderText: Le("list" === ue ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Ze,
            onValueChange: je,
            blurOnEnter: !0,
            onEnter: () => {
              ce[0] && ge(ce[0].name)
            }
          }, Ke), ce.length > 0 && (0, tN.jsx)("div", {
            className: "SmpPicker",
            children: ce.map((ee => {
              let {
                name: Pe
              } = ee;
              return (0, tN.jsx)(dt, {
                title: Pe,
                className: MM()("SmpPickerSlot", {
                  SmpPickerSlotOn: Pe === He
                }),
                onClick: () => {
                  ge(Pe)
                },
                children: (0, tN.jsx)(ht, {
                  item: Pe
                })
              }, Pe)
            }))
          })]
        }), He && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsxs)("div", {
            className: "SmpPickedName",
            children: [Oe, ie && (0, tN.jsx)(jt, {})]
          }), (0, tN.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, tN.jsxs)("div", {
              className: "SmpField",
              children: [(0, tN.jsxs)("span", {
                children: [Le("smpShop:quantity"), "list" === ue && Ae && (0, tN.jsx)("small", {
                  children: Le("smpShop:youHave", {
                    count: ne
                  })
                })]
              }), (0, tN.jsx)(Kt, {
                value: de,
                onChange: Ve,
                max: Ue,
                label: Le("smpShop:quantity")
              }), (0, tN.jsx)(Zt, {
                options: ae,
                value: de,
                onChange: Ve,
                ariaLabel: Le("smpShop:quantity")
              })]
            }), (0, tN.jsxs)("div", {
              className: "SmpField",
              children: [(0, tN.jsx)("span", {
                children: Le("smpShop:pricePerItem")
              }), (0, tN.jsx)(Kt, {
                value: Math.max(1, Fe),
                onChange: oe,
                max: 9999999,
                step: zt,
                label: Le("smpShop:pricePerItem")
              }), (0, tN.jsx)(Zt, {
                options: be,
                value: Fe,
                onChange: oe,
                ariaLabel: Le("smpShop:pricePerItem")
              })]
            })]
          }), "list" === ue && (0, tN.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, tN.jsxs)("span", {
              children: [Le("smpShop:youGet"), " ", (0, tN.jsx)(Ht, {
                amount: Math.max(0, Ge - re),
                exact: !0
              })]
            }), (0, tN.jsx)("small", {
              children: re > 0 ? Le("smpShop:listingFee", {
                fee: re.toLocaleString("en-US")
              }) : Le("smpShop:listingRules")
            })]
          }), (0, tN.jsx)(eN.r, {
            className: "SmpSubmit",
            disabled: !Ce && !fe && !Be,
            loading: Be || ie || Ae && ee.searching,
            onClick: Ie,
            children: "list" === ue ? Le("smpShop:listButton", {
              count: de,
              item: Oe
            }) : (0, tN.jsxs)(tN.Fragment, {
              children: [Le("smpShop:orderButton", {
                count: de,
                item: Oe
              }), " ", Fe >= 1 && (0, tN.jsx)(Ht, {
                amount: Ge
              })]
            })
          })]
        })]
      })
    }

    function Ql() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), Ne = Ct(), qe = null === (ee = Ne.shopInfo[Ne.categoryKey]) || void 0 === ee ? void 0 : ee.items, ye = At(qe, "search"), Ye = At(qe, "creator"), te = pt(qe, "enchantedCreator"), le = pt(qe, "listing"), Qe = At(qe, "empty"), xe = Ot(ye, le.length > 0 || null !== Qe), {
        searched: Re,
        shown: Le,
        loading: me
      } = xe, [he, ue] = (0, Me.useState)(!1), [He, Xe] = function() {
        const [ee, Pe] = (0, Ml.e)("smpMarketView", "list");
        return ["grid" === ee ? "grid" : "list", Pe]
      }(), de = "grid" === He, Ve = (0, Me.useMemo)((() => le.filter((ee => {
        let {
          meta: Pe
        } = ee;
        return null !== Pe.seller && Pe.item === Re
      })).map((ee => {
        let {
          meta: Pe
        } = ee;
        return Pe.pricePerItem
      })).sort(((ee, Pe) => ee - Pe))), [le, Re]), Fe = (0, Me.useMemo)((() => {
        const ee = new Set(xe.catalogue.map((ee => {
          let {
            name: Pe
          } = ee;
          return Pe
        })));
        return function(ee) {
          for (const Pe in ee)
            if ("sell" === ee[Pe].smp) return pt(ee[Pe].items, "sell").filter((ee => {
              let {
                item: Pe
              } = ee;
              return !Pe.enchant
            })).map((ee => {
              let {
                meta: Pe
              } = ee;
              return {
                item: Pe.item,
                quantity: Pe.quantity,
                sellPrice: Pe.pricePerItem
              }
            }));
          return []
        }(Ne.shopInfo).filter((Pe => {
          let {
            item: Ne
          } = Pe;
          return ee.has(Ne)
        }))
      }), [Ne.shopInfo, xe.catalogue]);
      return (0, tN.jsx)(Pl, {
        browser: xe,
        className: "SmpMarketTab",
        recentLabel: Pe("smpShop:recentlyListed"),
        action: (0, tN.jsx)(eN.r, {
          className: "SmpSellButton",
          onClick: () => {
            ue((ee => !ee))
          },
          children: Pe("smpShop:sell")
        }),
        above: he && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(sl, {
            mode: "list",
            creator: Ye,
            inventory: Fe,
            catalogue: xe.catalogue,
            names: xe.names,
            searching: me,
            prices: Ve,
            onPickItem: xe.searchFor,
            onClose: () => {
              ue(!1)
            }
          }), te.length > 0 && (0, tN.jsx)(xl, {
            entries: te
          })]
        }),
        listControls: (0, tN.jsx)(yl, {
          view: He,
          onChange: Xe
        }),
        summary: Le && (le.length > 0 ? Pe(1 === le.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: le.length,
          price: Lt(Nl(le, "min"))
        }) : Pe("smpShop:noOneSelling", {
          item: gt(xe.names, Le)
        })),
        list: me ? (0, tN.jsx)(Vt, {
          grid: de
        }) : le.length > 0 ? (0, tN.jsx)(Yl, {
          entries: le,
          view: He
        }) : Qe ? (0, tN.jsx)(St, {
          entry: Qe
        }) : (0, tN.jsx)(Vt, {
          count: 3,
          grid: de
        })
      })
    }

    function xl(ee) {
      let {
        entries: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), qe = Ct(), [ye, Ye] = (0, Me.useState)({});
      return (0, tN.jsx)("div", {
        className: "SmpList",
        children: Pe.map((ee => {
          var Pe, Me, te;
          let {
            key: le,
            item: se,
            meta: Qe
          } = ee;
          const xe = null !== (Pe = ye[le]) && void 0 !== Pe ? Pe : 1;
          return (0, tN.jsxs)(Xt, {
            className: "SmpRow",
            children: [(0, tN.jsx)(ht, {
              item: Qe.item,
              amount: Qe.quantity,
              tier: null !== (Me = null === (te = se.enchant) || void 0 === te ? void 0 : te.tier) && void 0 !== Me ? Me : null
            }), (0, tN.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, tN.jsx)("b", {
                children: (0, tN.jsx)(qt.b, {
                  text: se.customTitle
                })
              }), (0, tN.jsx)(ut, {
                enchant: se.enchant
              })]
            }), (0, tN.jsx)(Kt, {
              value: xe,
              onChange: ee => {
                Ye({
                  ...ye,
                  [le]: ee
                })
              },
              max: 9999999,
              step: zt,
              label: Ne("smpShop:pricePerItem")
            }), (0, tN.jsxs)(eN.r, {
              loading: qe.isPending(le),
              onClick: () => {
                qe.act(le, String(xe))
              },
              children: [Ne("smpShop:list"), " ", (0, tN.jsx)(Ht, {
                amount: xe
              })]
            })]
          }, le)
        }))
      })
    }
    const Rl = (0, Me.memo)((function(ee) {
      let {
        itemKey: Pe,
        item: Ne,
        quantity: Me,
        pricePerItem: qe,
        tier: ye,
        selected: Ye,
        onSelect: te
      } = ee;
      return (0, tN.jsxs)(dt, {
        className: MM()("SmpInventorySlot", {
          SmpInventorySlotOn: Ye
        }),
        title: Ne,
        onClick: () => {
          te(Pe)
        },
        children: [(0, tN.jsx)(ht, {
          item: Ne,
          amount: Me,
          tier: ye
        }), (0, tN.jsx)(Ht, {
          amount: qe
        })]
      })
    }));

    function Ll() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), Ne = Ct(), qe = null === (ee = Ne.shopInfo[Ne.categoryKey]) || void 0 === ee ? void 0 : ee.items, ye = pt(qe, "sell"), Ye = At(qe, "empty"), [te, le] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)({}), Re = ye.find((ee => {
        let {
          key: Pe
        } = ee;
        return Pe === te
      }));
      return 0 === ye.length ? (0, tN.jsx)("div", {
        className: "SmpScreen",
        children: (0, tN.jsx)(Ft, {
          title: Ye ? (0, tN.jsx)(qt.b, {
            text: Ye.item.customTitle
          }) : Pe("smpShop:nothingToSell"),
          children: Ye && (0, tN.jsx)(qt.b, {
            text: Ye.item.description
          })
        })
      }) : (0, tN.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, tN.jsx)("div", {
          className: "SmpInventoryGrid",
          children: ye.map((ee => {
            var Pe, Ne;
            let {
              key: Me,
              item: qe,
              meta: ye
            } = ee;
            return (0, tN.jsx)(Rl, {
              itemKey: Me,
              item: ye.item,
              quantity: ye.quantity,
              pricePerItem: ye.pricePerItem,
              tier: null !== (Pe = null === (Ne = qe.enchant) || void 0 === Ne ? void 0 : Ne.tier) && void 0 !== Pe ? Pe : null,
              selected: Me === te,
              onSelect: le
            }, Me)
          }))
        }), (0, tN.jsx)(yM.e, {
          level: 3,
          surface: "panel",
          className: MM()("SmpSellBar", {
            SmpSellBarIdle: !Re
          }),
          children: Re ? (0, tN.jsx)(ml, {
            entry: Re,
            choice: Gt(Re.item, Qe[Re.key]),
            onChoose: ee => {
              xe({
                ...Qe,
                [Re.key]: ee
              })
            }
          }) : (0, tN.jsx)("span", {
            className: "SmpMuted",
            children: Pe("smpShop:tapToSell")
          })
        })]
      })
    }

    function ml(ee) {
      var Pe, Ne, Me, qe;
      let {
        entry: ye,
        choice: Ye,
        onChoose: te
      } = ee;
      const {
        t: le
      } = (0, se.D)(), Qe = Ct(), {
        key: xe,
        item: Re,
        meta: Le
      } = ye, me = Et("dropdown" === (null === (Pe = Re.userInput) || void 0 === Pe ? void 0 : Pe.type) ? Re.userInput.dropdownOptions : []), he = null === Ye ? 0 : -(0, iY.c)(Re, Ye);
      return (0, tN.jsxs)(tN.Fragment, {
        children: [(0, tN.jsx)(ht, {
          item: Le.item,
          amount: Le.quantity,
          tier: null !== (Ne = null === (Me = Re.enchant) || void 0 === Me ? void 0 : Me.tier) && void 0 !== Ne ? Ne : null
        }), (0, tN.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, tN.jsx)("b", {
            children: (0, tN.jsx)(qt.b, {
              text: null !== (qe = Re.customTitle) && void 0 !== qe ? qe : Le.item
            })
          }), (0, tN.jsx)(ut, {
            enchant: Re.enchant
          }), (0, tN.jsx)("small", {
            children: le("smpShop:sellEach", {
              count: Le.quantity
            })
          })]
        }), (0, tN.jsx)(Zt, {
          options: me.map((ee => {
            let {
              label: Pe,
              quantity: Ne,
              isAll: Me
            } = ee;
            return {
              value: Pe,
              label: Me ? le("smpShop:all", {
                count: Ne
              }) : String(Ne)
            }
          })),
          value: Ye,
          onChange: te,
          ariaLabel: le("smpShop:quantity")
        }), (0, tN.jsxs)(eN.r, {
          loading: Qe.isPending(xe),
          disabled: null === Ye,
          onClick: () => {
            Qe.act(xe, Ye)
          },
          children: [le("smpShop:sellButton"), " ", (0, tN.jsx)(Ht, {
            amount: he
          })]
        })]
      })
    }
    var hl = Ne(3990),
      ul = Ne(2842),
      Hl = Ne(2734),
      Xl = Ne(3988);

    function dl(ee) {
      let {
        count: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), Me = (0, ye.d)().userContext.getPlayerRanks().includes(FN.g.rank), qe = (0, Hl.e)(), Ye = Me ? hl.l : hl.f;
      return (0, tN.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Ne(Pe > Ye ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Pe,
          limit: Ye
        }), !Me && qe && (0, tN.jsxs)(dt, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Xl.q)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, tN.jsx)(ul.b, {}), " ", Ne("smpShop:hyperRankUpTo", {
            count: hl.l
          })]
        })]
      })
    }

    function Vl() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), Ne = Ct(), Me = null === (ee = Ne.shopInfo[Ne.categoryKey]) || void 0 === ee ? void 0 : ee.items, qe = pt(Me, "collect"), ye = pt(Me, "myListing"), Ye = (ee, Pe) => Ne.isPending(ee) || !1 === Pe.canBuy;
      return (0, tN.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, tN.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Pe("smpShop:readyToCollect")
        }), qe.length > 0 ? (0, tN.jsx)("div", {
          className: "SmpList",
          children: qe.map((ee => {
            var Me, qe;
            let {
              key: ye,
              item: te,
              meta: le
            } = ee;
            return (0, tN.jsxs)(Xt, {
              className: "SmpRow",
              children: [(0, tN.jsx)(ht, {
                item: "sold" === le.type ? "Gold Coin" : le.item,
                amount: "sold" === le.type ? 0 : le.quantity,
                tier: null !== (Me = null === (qe = te.enchant) || void 0 === qe ? void 0 : qe.tier) && void 0 !== Me ? Me : null
              }), (0, tN.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, tN.jsx)("b", {
                  children: (0, tN.jsx)(qt.b, {
                    text: te.customTitle
                  })
                }), (0, tN.jsx)(ut, {
                  enchant: te.enchant
                }), (0, tN.jsx)("small", {
                  children: (0, tN.jsx)(qt.b, {
                    text: te.description
                  })
                })]
              }), (0, tN.jsx)(eN.m, {
                loading: Ye(ye, te),
                onClick: () => {
                  Ne.act(ye)
                },
                children: Pe("smpShop:collect")
              })]
            }, ye)
          }))
        }) : (0, tN.jsx)(Ft, {
          title: Pe("smpShop:nothingToCollect"),
          children: Pe("smpShop:nothingToCollectHint")
        }), (0, tN.jsx)(dl, {
          count: ye.length
        }), ye.length > 0 ? (0, tN.jsx)("div", {
          className: "SmpList",
          children: ye.map((ee => {
            var Me, qe;
            let {
              key: ye,
              item: te,
              meta: le
            } = ee;
            return (0, tN.jsxs)(Xt, {
              className: "SmpRow",
              children: [(0, tN.jsx)(ht, {
                item: le.item,
                amount: le.quantity,
                tier: null !== (Me = null === (qe = te.enchant) || void 0 === qe ? void 0 : qe.tier) && void 0 !== Me ? Me : null
              }), (0, tN.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, tN.jsx)("b", {
                  children: (0, tN.jsx)(qt.b, {
                    text: te.customTitle
                  })
                }), (0, tN.jsx)(ut, {
                  enchant: te.enchant
                }), (0, tN.jsx)("small", {
                  children: Pe("smpShop:timeLeft", {
                    time: wt(le.expiresAt)
                  })
                })]
              }), (0, tN.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, tN.jsx)(Ht, {
                  amount: le.pricePerItem
                }), (0, tN.jsx)("small", {
                  children: Pe("smpShop:each")
                })]
              }), (0, tN.jsx)(eN.R, {
                loading: Ye(ye, te),
                onClick: () => {
                  Ne.act(ye)
                },
                children: Pe("smpShop:cancel")
              })]
            }, ye)
          }))
        }) : (0, tN.jsx)(Ft, {
          title: Pe("smpShop:noActiveListings"),
          children: Pe("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Fl(ee) {
      let {
        done: Pe,
        of: Ne
      } = ee;
      return (0, tN.jsx)("span", {
        className: "SmpProgress",
        children: (0, tN.jsx)("i", {
          style: {
            width: `${Math.min(100,Pe/Math.max(1,Ne)*100)}%`
          }
        })
      })
    }

    function Sl(ee) {
      var Pe, Ne, Me;
      let {
        entry: qe,
        choice: ye,
        onChoose: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), le = Ct(), {
        key: Qe,
        item: xe,
        meta: Re
      } = qe, Le = "dropdown" === (null === (Pe = xe.userInput) || void 0 === Pe ? void 0 : Pe.type) ? xe.userInput.dropdownOptions : [], me = !0 === Re.processing, he = null !== Re.creator && (Re.owned > 0 || me), ue = he && Re.owned > 0 ? Et(Le) : [], He = null === ye ? 0 : null !== (Ne = null === (Me = ue.find((ee => ee.label === ye))) || void 0 === Me ? void 0 : Me.quantity) && void 0 !== Ne ? Ne : 0;
      return (0, tN.jsxs)(Xt, {
        className: "SmpRow SmpOrderRow",
        children: [(0, tN.jsx)(ht, {
          item: Re.item
        }), (0, tN.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, tN.jsx)("b", {
            children: (0, tN.jsx)(qt.b, {
              text: xe.customTitle
            })
          }), (0, tN.jsxs)("small", {
            children: [(0, tN.jsx)(Ht, {
              amount: Re.pricePerItem
            }), " ", te("smpShop:each"), " \xb7", " ", null === Re.creator ? te("smpShop:you") : (0, tN.jsx)(qt.b, {
              text: [{
                entityName: Re.creator
              }]
            })]
          }), (0, tN.jsx)(Fl, {
            done: Re.delivered,
            of: Re.wanted
          })]
        }), he ? (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(Zt, {
            options: ue.map((ee => {
              let {
                label: Pe,
                quantity: Ne,
                isAll: Me
              } = ee;
              return {
                value: Pe,
                label: Me ? te("smpShop:max", {
                  count: Ne
                }) : String(Ne)
              }
            })),
            value: ye,
            onChange: Ye,
            ariaLabel: te("smpShop:quantity")
          }), (0, tN.jsxs)(eN.r, {
            loading: le.isPending(Qe) || me,
            disabled: null === ye,
            onClick: () => {
              le.act(Qe, ye)
            },
            children: [te("smpShop:deliver"), " ", (0, tN.jsx)(Ht, {
              amount: He * Re.pricePerItem
            })]
          })]
        }) : (0, tN.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Re.creator ? te("smpShop:yourOrder") : te("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Zl() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), Ne = Ct(), qe = null === (ee = Ne.shopInfo[Ne.categoryKey]) || void 0 === ee ? void 0 : ee.items, ye = At(qe, "search"), Ye = At(qe, "creator"), te = pt(qe, "order"), le = At(qe, "empty"), Qe = Ot(ye, te.length > 0 || null !== le), [xe, Re] = (0, Me.useState)(!1), [Le, me] = (0, Me.useState)({});
      return (0, tN.jsx)(Pl, {
        browser: Qe,
        recentLabel: Pe("smpShop:recentOrders"),
        action: (0, tN.jsx)(eN.r, {
          onClick: () => {
            Re((ee => !ee))
          },
          children: Pe("smpShop:createOrder")
        }),
        above: xe && (0, tN.jsx)(sl, {
          mode: "order",
          creator: Ye,
          catalogue: Qe.catalogue,
          names: Qe.names,
          searching: Qe.loading,
          prices: [],
          onPickItem: Qe.searchFor,
          onClose: () => {
            Re(!1)
          }
        }),
        onBack: () => {
          Re(!1)
        },
        summary: te.length > 0 && Pe(1 === te.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: te.length,
          price: Lt(Nl(te, "max"))
        }),
        list: Qe.loading ? (0, tN.jsx)(Vt, {}) : te.length > 0 ? (0, tN.jsx)(ft.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nt,
          observerUpdateDeps: [te.length],
          children: te.map((ee => (0, tN.jsx)(Sl, {
            entry: ee,
            choice: Gt(ee.item, Le[ee.key]),
            onChoose: Pe => {
              me({
                ...Le,
                [ee.key]: Pe
              })
            }
          }, ee.key)))
        }) : le ? (0, tN.jsx)(St, {
          entry: le
        }) : (0, tN.jsx)(Vt, {
          count: 3
        })
      })
    }

    function jl() {
      var ee;
      const {
        t: Pe
      } = (0, se.D)(), Ne = Ct(), Me = pt(null === (ee = Ne.shopInfo[Ne.categoryKey]) || void 0 === ee ? void 0 : ee.items, "myOrder");
      return 0 === Me.length ? (0, tN.jsx)("div", {
        className: "SmpScreen",
        children: (0, tN.jsx)(Ft, {
          title: Pe("smpShop:noOrders"),
          children: Pe("smpShop:noOrdersHint")
        })
      }) : (0, tN.jsx)("div", {
        className: "SmpScreen",
        children: (0, tN.jsx)("div", {
          className: "SmpList",
          children: Me.map((ee => {
            let {
              key: Me,
              item: qe,
              meta: ye
            } = ee;
            const Ye = Ne.isPending(Me) || !1 === qe.canBuy;
            return (0, tN.jsxs)(Xt, {
              className: "SmpRow",
              children: [(0, tN.jsx)(ht, {
                item: ye.item,
                amount: ye.collectable
              }), (0, tN.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, tN.jsx)("b", {
                  children: (0, tN.jsx)(qt.b, {
                    text: qe.customTitle
                  })
                }), (0, tN.jsxs)("small", {
                  children: [(0, tN.jsx)(Ht, {
                    amount: ye.pricePerItem
                  }), " ", Pe("smpShop:each"), ye.collectable > 0 && ` \xb7 ${Pe("smpShop:readyCount",{count:ye.collectable})}`]
                }), (0, tN.jsx)(Fl, {
                  done: ye.delivered,
                  of: ye.wanted
                })]
              }), ye.collectable > 0 ? (0, tN.jsx)(eN.m, {
                loading: Ye,
                onClick: () => {
                  Ne.act(Me)
                },
                children: Pe("smpShop:collectCount", {
                  count: ye.collectable
                })
              }) : (0, tN.jsx)(eN.R, {
                loading: Ye,
                onClick: () => {
                  Ne.act(Me)
                },
                children: Pe("smpShop:cancel")
              })]
            }, Me)
          }))
        })
      })
    }
    const Kl = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      zl = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Wl(ee, Pe) {
      let Ne = !1;
      const Me = {};
      for (const qe in ee) Pe(qe, ee[qe]) ? Me[qe] = ee[qe] : Ne = !0;
      return Ne ? Me : ee
    }

    function kl(ee) {
      var Pe, Ne, qe, ye;
      const {
        show: Ye,
        shopInfo: te,
        selectedCategoryKey: le
      } = ee, {
        t: Qe
      } = (0, se.D)(), xe = null !== le && void 0 !== le ? le : "", Re = vt(te, xe), Le = null === (Pe = te[xe]) || void 0 === Pe ? void 0 : Pe.items, me = null !== Re, [he, ue] = (0, Me.useState)({}), [He, Xe] = (0, Me.useState)([]), [de, Ve] = (0, Me.useState)(!1), [Fe, Se] = (0, Me.useState)(null), [, Ze] = (0, Me.useState)(0), je = (0, Me.useRef)(0), Ke = (0, Me.useRef)({}), ze = (0, Me.useRef)({
        items: Le,
        pending: he,
        shopInfo: te,
        active: me,
        show: Ye,
        canAfford: ee.canAfford,
        buy: ee.buy
      });
      ze.current = {
        items: Le,
        pending: he,
        shopInfo: te,
        active: me,
        show: Ye,
        canAfford: ee.canAfford,
        buy: ee.buy
      };
      const We = (0, Me.useCallback)((ee => {
        je.current++;
        const Pe = je.current;
        Xe((Ne => [{
          id: Pe,
          text: ee
        }, ...Ne].slice(0, 8))), Se(Pe)
      }), []);
      (0, Me.useEffect)((() => {
        if (null === Fe) return;
        const ee = setTimeout((() => {
          Se(null)
        }), xt.d);
        return () => {
          clearTimeout(ee)
        }
      }), [Fe]), (0, Me.useEffect)((() => {
        const Pe = ee.message;
        if (!Pe) return;
        const {
          shopInfo: Ne,
          active: Me,
          items: qe
        } = ze.current, ye = null !== Pe.categoryKey ? null !== vt(Ne, Pe.categoryKey) : Me;
        (ye || Me) && We(Pe.text), ye && ue((ee => Wl(ee, (ee => {
          var Pe, Ne;
          return !Kl.has(null === qe || void 0 === qe || null === (Pe = qe[ee]) || void 0 === Pe || null === (Ne = Pe.smp) || void 0 === Ne ? void 0 : Ne.kind)
        }))))
      }), [ee.message, We]), (0, Me.useEffect)((() => {
        ue((ee => Wl(ee, ((ee, Pe) => rt(null === Le || void 0 === Le ? void 0 : Le[ee]) === Pe.snapshot))))
      }), [te, Le]);
      const ke = Object.keys(he).length > 0;
      (0, Me.useEffect)((() => {
        if (!ke) return;
        const ee = setInterval((() => {
          const {
            pending: ee,
            items: Pe,
            show: Ne
          } = ze.current;
          if (!Ne) return;
          Ze((ee => ee + 1));
          const Me = Date.now(),
            qe = Object.keys(ee).filter((Ne => Me - ee[Ne].at >= 12e3 && rt(null === Pe || void 0 === Pe ? void 0 : Pe[Ne]) === ee[Ne].snapshot));
          if (0 === qe.length) return;
          const ye = qe.some((Ne => {
            var Me, qe;
            return "search" !== (null === Pe || void 0 === Pe || null === (Me = Pe[Ne]) || void 0 === Me || null === (qe = Me.smp) || void 0 === qe ? void 0 : qe.kind) || ee[Ne].resend
          }));
          for (const Ye of qe) Ke.current[Ye] = Me;
          ue((ee => Wl(ee, (ee => !qe.includes(ee))))), ye && We(Qe("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ee)
        }
      }), [ke]), (0, Me.useEffect)((() => {
        ue({})
      }), [xe]), (0, Me.useEffect)((() => {
        Ye || Ve(!1)
      }), [Ye]);
      const De = (0, Me.useCallback)((function(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Me,
            pending: qe,
            canAfford: ye,
            buy: Ye
          } = ze.current, te = null === Me || void 0 === Me ? void 0 : Me[ee];
          if (!te || ee in qe || !1 === te.canBuy) return !1;
          if (!ye(te, (0, iY.c)(te, Pe))) return !1;
          Ye(ee, te, Pe);
          const le = {
            snapshot: rt(te),
            at: Date.now(),
            resend: Ne
          };
          return ze.current.pending = {
            ...ze.current.pending,
            [ee]: le
          }, ue((Pe => ({
            ...Pe,
            [ee]: le
          }))), !0
        }), []),
        Je = (0, Me.useMemo)((() => ({
          shopInfo: te,
          categoryKey: xe,
          canAfford: ee.canAfford,
          isPending: ee => ee in he,
          gaveUpAt: ee => {
            var Pe;
            return null !== (Pe = Ke.current[ee]) && void 0 !== Pe ? Pe : 0
          },
          act: De,
          notify: We
        })), [te, xe, ee.canAfford, he, De, We]),
        ve = Math.min(...Object.values(he).map((ee => ee.at))),
        pe = ke && Date.now() - ve > 1500,
        Ae = He.length > 1,
        ne = null !== (Ne = null === (qe = te[xe]) || void 0 === qe ? void 0 : qe.customTitle) && void 0 !== Ne ? Ne : xe,
        Ue = null === (ye = te[xe]) || void 0 === ye ? void 0 : ye.description;
      let we = null;
      return "market" === Re ? we = (0, tN.jsx)(Ql, {}) : "sell" === Re ? we = (0, tN.jsx)(Ll, {}) : "collect" === Re ? we = (0, tN.jsx)(Vl, {}) : "orders" === Re ? we = (0, tN.jsx)(Zl, {}) : "myOrders" === Re && (we = (0, tN.jsx)(jl, {})), (0, tN.jsx)(Bt.Provider, {
        value: Je,
        children: (0, tN.jsx)("div", {
          className: "SmpShopHost",
          hidden: !me,
          children: (0, tN.jsxs)("div", {
            className: "SmpShop",
            children: [(0, tN.jsx)("header", {
              className: "SmpHeader",
              children: (0, tN.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, tN.jsxs)("h2", {
                  children: [Re && (0, tN.jsx)(PN.b, {
                    name: zl[Re]
                  }), Qe(ne)]
                }), Ue && (0, tN.jsx)("p", {
                  children: (0, tN.jsx)(qt.b, {
                    text: Ue
                  })
                })]
              })
            }), (0, tN.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Ye && we
            }), (0, tN.jsxs)("button", {
              type: "button",
              className: MM()("SmpStatus", {
                SmpStatusWaiting: ke,
                SmpStatusFresh: !ke && null !== Fe,
                SmpStatusHasHistory: Ae
              }),
              "aria-live": "polite",
              "aria-expanded": Ae ? de : void 0,
              onClick: () => {
                Ae && Ve((ee => !ee))
              },
              children: [ke ? (0, tN.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, tN.jsx)(jt, {}), Qe(pe ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : He[0] ? (0, tN.jsx)("span", {
                className: "SmpStatusText",
                children: (0, tN.jsx)(qt.b, {
                  text: He[0].text
                })
              }, He[0].id) : (0, tN.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Qe("smpShop:ready")
              }), Ae && (0, tN.jsx)("small", {
                children: Qe("smpShop:recentMessages", {
                  count: He.length
                })
              })]
            }), de && Ae && (0, tN.jsx)(yM.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: He.map((ee => (0, tN.jsx)("div", {
                children: (0, tN.jsx)(qt.b, {
                  text: ee.text
                })
              }, ee.id)))
            })]
          })
        })
      })
    }
    var Dl = Ne(2676),
      Jl = Ne(9899);
    const vl = "\x1floadout";

    function pl(ee) {
      const Pe = [];
      for (const Ne in ee) {
        const Me = ee[Ne].loadout;
        Me && Pe.push({
          categoryKey: Ne,
          config: Me
        })
      }
      return Pe.sort(((ee, Pe) => Al(ee.config) - Al(Pe.config)))
    }

    function Al(ee) {
      return "gun" === ee.slot ? 0 : ee.tier
    }

    function nl(ee) {
      const Pe = [];
      for (const Ne of (0, xt.m)(ee)) ee[Ne].loadout ? Pe.includes(vl) || Pe.push(vl) : Pe.push(Ne);
      return Pe
    }

    function Ul(ee, Pe) {
      const Ne = [];
      for (const Me in ee) {
        const qe = ee[Me].loadout;
        (null === qe || void 0 === qe ? void 0 : qe.kind) === Pe && Ne.push({
          key: Me,
          item: ee[Me],
          meta: qe
        })
      }
      return Ne.sort(((ee, Pe) => {
        const Ne = El(ee.meta) - El(Pe.meta);
        return 0 !== Ne ? Ne : ee.meta.free !== Pe.meta.free ? ee.meta.free ? -1 : 1 : ee.key.localeCompare(Pe.key)
      }))
    }
    const wl = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function El(ee) {
      return "gun" === ee.kind ? wl.indexOf(ee.gunClass) : 0
    }
    const Tl = ["damage", "fireRate", "accuracy"];

    function ol(ee, Pe) {
      var Ne, Me, qe;
      const ye = Jl.e[ee];
      if (!ye) return null;
      const Ye = {
        ...ye,
        ...Pe
      };
      return {
        damage: Ye.damage * (null !== (Ne = Ye.shotPelletCount) && void 0 !== Ne ? Ne : 1),
        fireRate: gl(Ye.fireRate, null !== (Me = Ye.burstCount) && void 0 !== Me ? Me : 1, null !== (qe = Ye.burstDelay) && void 0 !== qe ? qe : 0),
        accuracy: -(Ye.altInaccuracyStanding + Ye.altInaccuracyFromShot),
        clipSize: Ye.clipSize
      }
    }

    function gl(ee, Pe, Ne) {
      return 6e4 * Pe / (6e4 / ee + (Pe - 1) * Ne)
    }

    function Gl(ee, Pe, Ne, Me) {
      if ("accuracy" !== ee) return Ne <= 0 ? 1 : Pe / Ne;
      const qe = Math.sqrt(-Me) - Math.sqrt(-Ne);
      return qe <= 0 ? 1 : 1 - (Math.sqrt(-Pe) - Math.sqrt(-Ne)) / qe * .94
    }

    function rl(ee) {
      let {
        iconName: Pe
      } = ee;
      return Qe.gameBridge.lookup("isItemName", Pe) ? (0, tN.jsx)(aY.c, {
        itemName: Pe,
        amount: 1
      }) : (0, tN.jsx)(PN.b, {
        name: Pe,
        className: "2x"
      })
    }

    function Bl(ee) {
      let {
        currency: Pe,
        className: Ne,
        iconRef: Me
      } = ee;
      return (0, tN.jsx)("span", {
        ref: Me,
        className: Ne,
        style: {
          color: Pe.iconColour
        },
        children: (0, tN.jsx)(rl, {
          iconName: Pe.icon
        })
      })
    }
    const Cl = {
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

    function fl(ee) {
      let {
        entry: Pe,
        stats: Ne,
        bars: Me,
        compared: qe,
        buy: ye,
        canAfford: Ye,
        currency: te
      } = ee;
      const {
        t: le
      } = (0, se.D)(), {
        meta: Qe
      } = Pe;
      return (0, tN.jsxs)("div", {
        className: MM()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Qe.equipped,
          LoadoutCardLocked: !Qe.unlocked
        }),
        children: [!Qe.unlocked && (0, tN.jsx)(PN.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, tN.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, tN.jsx)(aY.c, {
            itemName: Qe.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, tN.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, tN.jsx)("b", {
            children: Pe.key
          }), (0, tN.jsxs)("small", {
            children: [le(Cl[Qe.gunClass]), Ne && (0, tN.jsxs)(tN.Fragment, {
              children: [" \xb7 ", le("loadoutShop:rounds", {
                count: Ne.clipSize
              })]
            })]
          })]
        }), Ne && Me && (0, tN.jsx)("div", {
          className: "LoadoutStats",
          children: Tl.map((ee => {
            const Pe = qe ? function(ee, Pe) {
              const Ne = Math.max(Math.abs(ee), Math.abs(Pe), 1);
              return Math.abs(ee - Pe) / Ne < .05 ? null : ee > Pe ? "better" : "worse"
            }(Ne[ee], qe[ee]) : null;
            return (0, tN.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, tN.jsx)("span", {
                children: le(`loadoutShop:${ee}`)
              }), (0, tN.jsx)("div", {
                className: "LoadoutBar",
                children: (0, tN.jsx)("i", {
                  className: MM()({
                    LoadoutBarBetter: "better" === Pe,
                    LoadoutBarWorse: "worse" === Pe
                  }),
                  style: {
                    width: 100 * Me[ee] + "%"
                  }
                })
              })]
            }, ee)
          }))
        }), (0, tN.jsx)(il, {
          entry: Pe,
          buy: ye,
          canAfford: Ye,
          currency: te
        })]
      })
    }

    function Il(ee) {
      let {
        entry: Pe,
        buy: Ne,
        canAfford: Me,
        currency: qe
      } = ee;
      const {
        meta: ye
      } = Pe;
      return (0, tN.jsxs)("div", {
        className: MM()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: ye.equipped,
          LoadoutCardLocked: !ye.unlocked
        }),
        children: [!ye.unlocked && (0, tN.jsx)(PN.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, tN.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, tN.jsx)(PN.b, {
            name: ye.icon
          })
        }), (0, tN.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, tN.jsx)("b", {
            children: Pe.key
          }), (0, tN.jsx)("small", {
            children: ye.description
          })]
        }), (0, tN.jsx)(il, {
          entry: Pe,
          buy: Ne,
          canAfford: Me,
          currency: qe
        })]
      })
    }

    function il(ee) {
      let {
        entry: Pe,
        buy: Ne,
        canAfford: Me,
        currency: qe
      } = ee;
      const {
        t: ye
      } = (0, se.D)(), {
        meta: Ye,
        item: te
      } = Pe, le = () => {
        Ne(Pe.key, te)
      };
      return (0, tN.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Ye.equipped && (0, tN.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, tN.jsx)(PN.b, {
            name: "check"
          }), ye("loadoutShop:equipped")]
        }), Ye.unlocked && !Ye.equipped && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)("span", {
            className: "LoadoutCardState",
            children: Ye.free ? ye("loadoutShop:free") : ye("loadoutShop:owned")
          }), (0, tN.jsx)(eN.e, {
            className: "LoadoutCardButton",
            disabled: !Me,
            onClick: le,
            children: ye("loadoutShop:equip")
          })]
        }), !Ye.unlocked && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsxs)("span", {
            className: MM()("LoadoutPrice", {
              LoadoutPriceShort: !Me
            }),
            children: [qe && (0, tN.jsx)(Bl, {
              currency: qe,
              className: "LoadoutPriceIcon"
            }), te.cost]
          }), (0, tN.jsx)(eN.m, {
            className: "LoadoutCardButton",
            disabled: !Me,
            onClick: le,
            children: ye("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Ol(ee) {
      let {
        shopInfo: Pe,
        selectedCategoryKey: Ne,
        selectCategory: qe,
        buy: ye,
        canAfford: Ye,
        currencyAmounts: te
      } = ee;
      const {
        t: le
      } = (0, se.D)(), Qe = pl(Pe), {
        loadout: xe,
        items: Re
      } = Pe[Ne], Le = ee => Ye(ee, (0, iY.c)(ee, null)), me = {
        buy: (ee, Pe) => {
          Le(Pe) && ye(ee, Pe)
        },
        affordable: Le,
        currencyAmounts: te
      };
      return (0, tN.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, tN.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, tN.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, tN.jsx)("h2", {
              children: le("loadoutShop:title")
            }), (0, tN.jsx)("p", {
              children: le("loadoutShop:subtitle")
            })]
          }), (0, tN.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Qe.map((ee => {
              var ye, Ye;
              const {
                config: le
              } = ee;
              return (0, tN.jsxs)(Me.Fragment, {
                children: ["perk" === le.slot && (0, tN.jsx)(al, {
                  points: le.points,
                  reached: (null !== (ye = null === te || void 0 === te || null === (Ye = te[le.pointsCurrency]) || void 0 === Ye ? void 0 : Ye.amount) && void 0 !== ye ? ye : 0) >= le.points
                }), (0, tN.jsx)(bl, {
                  slot: ee,
                  items: Pe[ee.categoryKey].items,
                  selected: ee.categoryKey === Ne,
                  onClick: () => {
                    qe(ee.categoryKey)
                  }
                })]
              }, ee.categoryKey)
            }))
          }), (0, tN.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === xe || void 0 === xe ? void 0 : xe.slot) && (0, tN.jsx)(Ps, {
              items: Re,
              ...me
            }), "perk" === (null === xe || void 0 === xe ? void 0 : xe.slot) && (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)("p", {
                className: "LoadoutPickerNote",
                children: le("loadoutShop:tierPicker", {
                  tier: xe.tier,
                  points: xe.points
                })
              }), (0, tN.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Ul(Re, "perk").map((ee => (0, tN.jsx)(Il, {
                  entry: ee,
                  buy: me.buy,
                  canAfford: Le(ee.item),
                  currency: cl(te, ee.item)
                }, ee.key)))
              })]
            })]
          })]
        })
      })
    }

    function cl(ee, Pe) {
      return Pe.currency ? null === ee || void 0 === ee ? void 0 : ee[Pe.currency] : void 0
    }

    function al(ee) {
      let {
        points: Pe,
        reached: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: MM()("LoadoutStep", {
          LoadoutStepReached: Ne
        }),
        title: Me("loadoutShop:pointsTooltip", {
          points: Pe
        }),
        children: [(0, tN.jsx)(PN.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, tN.jsxs)("span", {
          children: [Ne && (0, tN.jsx)(PN.b, {
            name: "check"
          }), Me("loadoutShop:points", {
            points: Pe
          })]
        })]
      })
    }

    function bl(ee) {
      let {
        slot: Pe,
        items: Ne,
        selected: Me,
        onClick: qe
      } = ee;
      const {
        t: ye
      } = (0, se.D)(), {
        config: Ye
      } = Pe, te = "gun" === Ye.slot ? es(Ul(Ne, "gun")) : es(Ul(Ne, "perk")), le = "gun" === Ye.slot ? ye("loadoutShop:gun") : ye("loadoutShop:tier", {
        tier: Ye.tier
      });
      return (0, tN.jsxs)("button", {
        type: "button",
        className: MM()("LoadoutSlot", {
          LoadoutSlotSelected: Me,
          LoadoutSlotEmpty: !te
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Me ? "true" : void 0,
        "aria-pressed": Me,
        onClick: qe,
        children: [(0, tN.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === te || void 0 === te ? void 0 : te.meta.kind) && (0, tN.jsx)(aY.c, {
            itemName: te.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === te || void 0 === te ? void 0 : te.meta.kind) && (0, tN.jsx)(PN.b, {
            name: te.meta.icon
          }), !te && (0, tN.jsx)(PN.b, {
            name: "plus"
          })]
        }), (0, tN.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, tN.jsx)("small", {
            children: le
          }), (0, tN.jsx)("b", {
            children: te ? te.key : ye("gun" === Ye.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function es(ee) {
      var Pe;
      return null !== (Pe = ee.find((ee => ee.meta.equipped))) && void 0 !== Pe ? Pe : null
    }

    function Ps(ee) {
      let {
        items: Pe,
        buy: Ne,
        affordable: Me,
        currencyAmounts: qe
      } = ee;
      const {
        t: ye
      } = (0, se.D)(), Ye = Ul(Pe, "gun"), te = es(Ye), le = {};
      for (const {
          meta: se
        }
        of Ye) {
        const ee = Dl.b.get(`${se.gun}GunStats`),
          Pe = ol(se.gun, ee);
        Pe && (le[se.gun] = Pe)
      }
      const Qe = function(ee) {
          const Pe = {},
            Ne = {};
          for (const qe of Tl) {
            Pe[qe] = -1 / 0, Ne[qe] = 1 / 0;
            for (const Me in ee) Pe[qe] = Math.max(Pe[qe], ee[Me][qe]), Ne[qe] = Math.min(Ne[qe], ee[Me][qe])
          }
          const Me = {};
          for (const qe in ee) {
            Me[qe] = {};
            for (const ye of Tl) Me[qe][ye] = Math.max(.06, Gl(ye, ee[qe][ye], Pe[ye], Ne[ye]))
          }
          return Me
        }(le),
        xe = te ? le[te.meta.gun] : void 0,
        [Re, Le] = ye("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, tN.jsxs)(tN.Fragment, {
        children: [te && (0, tN.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Re, (0, tN.jsx)("b", {
            className: "LoadoutGold",
            children: te.key
          }), Le]
        }), (0, tN.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Ye.map((ee => (0, tN.jsx)(fl, {
            entry: ee,
            stats: le[ee.meta.gun],
            bars: Qe[ee.meta.gun],
            compared: ee.meta.equipped ? void 0 : xe,
            buy: Ne,
            canAfford: Me(ee.item),
            currency: cl(qe, ee.item)
          }, ee.key)))
        })]
      })
    }
    var Ns = Ne(2398);
    const Ms = (0, Me.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var qs = Ne(6169),
      ys = Ne(38930);

    function Ys(ee, Pe, Ne) {
      const Me = ee.filter((ee => ee !== Pe));
      return Me.splice(Ne, 0, Pe), Me
    }

    function ts(ee, Pe) {
      return ee.length === Pe.length && ee.every(((ee, Ne) => ee === Pe[Ne]))
    }
    var ls = Ne(38942);

    function ss(ee) {
      let {
        count: Pe,
        max: Ne,
        canReset: qe,
        onReset: ye,
        onDone: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), [le, Qe] = (0, Me.useState)(!1);
      return (0, Me.useEffect)((() => {
        if (!le) return;
        const ee = window.setTimeout((() => {
          Qe(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ee)
        }
      }), [le]), (0, tN.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, tN.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: te("bedwarsShop:editing")
        }), (0, tN.jsxs)(yM.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: MM()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Pe >= Ne
          }),
          title: te("bedwarsShop:pinnedCount", {
            pinned: Pe,
            max: Ne
          }),
          children: [(0, tN.jsx)(PN.b, {
            name: "thumbs-up"
          }), Pe, "/", Ne]
        }), (0, tN.jsxs)(yM.e, {
          level: 3,
          surface: "raised",
          interactive: qe,
          as: "button",
          type: "button",
          className: MM()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: le
          }),
          disabled: !qe,
          "aria-label": te("bedwarsShop:resetQuickBuy"),
          title: te("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            le ? (Qe(!1), ye()) : Qe(!0)
          },
          children: [(0, tN.jsx)(PN.b, {
            name: "rotate-left"
          }), le && te("bedwarsShop:resetConfirm")]
        }), (0, tN.jsxs)(yM.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: Ye,
          children: [(0, tN.jsx)(PN.b, {
            name: "check"
          }), te("bedwarsShop:done")]
        })]
      })
    }
    var Qs = Ne(38944),
      xs = Ne(1989);

    function Rs(ee) {
      let {
        item: Pe,
        state: Ne,
        currency: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)();
      if ((0, ys.y)(Ne)) {
        var ye;
        const ee = null === (ye = Pe.bedwars) || void 0 === ye ? void 0 : ye.tiers,
          Me = void 0 !== ee && ee.owned >= ee.total;
        return (0, tN.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, tN.jsx)(PN.b, {
            name: "done" === Ne ? "check" : "xmark"
          }), Me && qe("bedwarsShop:max"), !Me && Pe.buyButtonText && (0, tN.jsx)(qt.b, {
            text: Pe.buyButtonText
          })]
        })
      }
      return (0, tN.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Me && (0, tN.jsx)(Bl, {
          currency: Me,
          className: "BedwarsTilePriceIcon"
        }), (0, tN.jsx)("b", {
          children: (0, iY.c)(Pe, null)
        }), "short" === Ne && (0, tN.jsx)(PN.b, {
          name: "lock"
        })]
      })
    }

    function Ls(ee) {
      let {
        paid: Pe,
        price: Ne
      } = ee;
      return (0, tN.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, tN.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * Pe / Ne + "%"
          }
        }), (0, tN.jsxs)("b", {
          children: [Pe, "/", Ne]
        })]
      })
    }

    function ms(ee) {
      var Pe;
      let {
        item: Ne
      } = ee;
      return (0, tN.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, tN.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Ne.image && (0, tN.jsx)(et, {
            item: Ne
          }), (null !== (Pe = Ne.amount) && void 0 !== Pe ? Pe : 0) > 1 && (0, tN.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Ne.amount
          })]
        })
      })
    }

    function hs(ee) {
      var Pe, Ne, qe, ye, Ye, te;
      let {
        itemKey: le,
        keyCode: Qe,
        touch: xe,
        item: Re,
        state: Le,
        currency: me,
        waiting: he,
        actions: ue
      } = ee;
      const {
        t: He
      } = (0, se.D)(), Xe = (0, Me.useRef)(null), de = (0, Me.useRef)({
        itemKey: le,
        state: Le,
        actions: ue
      });
      de.current = {
        itemKey: le,
        state: Le,
        actions: ue
      };
      const Ve = (0, Me.useRef)(null),
        Fe = (0, Me.useRef)(0),
        Se = (0, Me.useRef)(0),
        Ze = (0, Me.useRef)(null),
        je = (0, Me.useRef)(!1),
        Ke = !0 === (null === (Pe = Re.bedwars) || void 0 === Pe ? void 0 : Pe.stackable),
        ze = null === (Ne = Re.bedwars) || void 0 === Ne ? void 0 : Ne.board,
        We = () => {
          var ee, Pe;
          window.clearTimeout(Fe.current), window.clearInterval(Se.current), null === (ee = Ze.current) || void 0 === ee || ee.abort(), Ze.current = null, Ve.current = null, null === (Pe = Xe.current) || void 0 === Pe || Pe.classList.remove("BedwarsTileHolding")
        };
      (0, Me.useEffect)((() => We), []);
      const ke = (0, ys.y)(Le);
      return (0, tN.jsxs)(yM.e, {
        as: "button",
        level: 3,
        interactive: !ke,
        ref: Xe,
        type: "button",
        className: MM()("BedwarsTile", `BedwarsTile-${Le}`),
        "data-key-code": null !== Qe && void 0 !== Qe ? Qe : void 0,
        "aria-disabled": ke || void 0,
        "data-pad-repeat": null !== (qe = (0, lt.d)(Re)) && void 0 !== qe ? qe : void 0,
        "data-pad-repeat-wait": he || void 0,
        onPointerDown: ee => {
          if (ee.button > 0 || (0, tt.o)(ee.nativeEvent)) return;
          We(), je.current = !1, Ve.current = {
            x: ee.clientX,
            y: ee.clientY
          };
          const Pe = "mouse" !== ee.pointerType;
          Fe.current = window.setTimeout((() => {
            (ee => {
              const Pe = Xe.current;
              if (!Ve.current || !Pe) return;
              const Ne = Ke && "buy" === de.current.state;
              if ((Ne || ee) && (je.current = !0, ee && de.current.actions.showTip(de.current.itemKey, Pe), Ne && de.current.actions.attempt(de.current.itemKey, Pe, !1))) {
                Pe.classList.add("BedwarsTileHolding");
                const ee = new AbortController;
                window.addEventListener("pointerdown", We, {
                  capture: !0,
                  signal: ee.signal
                }), window.addEventListener("blur", We, {
                  signal: ee.signal
                }), document.addEventListener("visibilitychange", We, {
                  signal: ee.signal
                }), Ze.current = ee;
                let Ne = 0;
                Se.current = window.setInterval((() => {
                  (++Ne > 16 || !de.current.actions.attempt(de.current.itemKey, Pe, !0)) && We()
                }), 250)
              }
            })(Pe)
          }), 380)
        },
        onPointerMove: ee => {
          const Pe = Ve.current;
          !Pe || je.current || (0, xs.e)(Pe, ee) || window.clearTimeout(Fe.current)
        },
        onPointerUp: We,
        onPointerCancel: We,
        onPointerLeave: ee => {
          We(), "mouse" === ee.pointerType && ue.showTip(null, null)
        },
        onPointerEnter: ee => {
          "mouse" === ee.pointerType && Xe.current && ue.showTip(le, Xe.current)
        },
        onContextMenu: ee => {
          ee.preventDefault()
        },
        onClick: ee => {
          const Pe = je.current && ee.detail > 0;
          ee.detail > 0 && (je.current = !1), Pe || Xe.current && ue.attempt(le, Xe.current, !1)
        },
        children: [(Qe || xe || Re.badge) && (0, tN.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Qe && (0, tN.jsx)(wy.e, {
            keyCode: Qe,
            padHidesKey: !0
          }), xe && (0, tN.jsx)(yM.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ee => {
              ee.stopPropagation()
            },
            onClick: ee => {
              ee.stopPropagation(), ue.showTip(le, Xe.current)
            },
            children: (0, tN.jsx)(PN.b, {
              name: "circle-info"
            })
          }), Re.badge && (0, tN.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, tN.jsx)(qt.b, {
              text: Re.badge.text
            })
          })]
        }), (null === (ye = Re.bedwars) || void 0 === ye ? void 0 : ye.tiers) && (0, tN.jsx)(Qs.e, {
          owned: Re.bedwars.tiers.owned,
          total: Re.bedwars.tiers.total
        }), (0, tN.jsx)(ms, {
          item: Re
        }), (0, tN.jsxs)("span", {
          className: "BedwarsTileName",
          children: [ze && He(`bedwarsShop:${ze}`), !ze && (0, tN.jsx)(qt.b, {
            text: null !== (Ye = Re.customTitle) && void 0 !== Ye ? Ye : le
          })]
        }), ze && (0, tN.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, tN.jsx)(qt.b, {
            text: Re.description
          })
        }), (null === (te = Re.bedwars) || void 0 === te ? void 0 : te.chipIn) && (0, tN.jsx)(Ls, {
          paid: Re.bedwars.chipIn.paid,
          price: Re.bedwars.chipIn.price
        }), (0, tN.jsx)(Rs, {
          item: Re,
          state: Le,
          currency: me
        })]
      })
    }

    function us(ee) {
      ee.animate([{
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

    function Hs(ee) {
      var Pe, Ne;
      let {
        itemKey: Me,
        item: qe,
        className: ye,
        corner: Ye,
        extra: te,
        bar: le,
        ...se
      } = ee;
      return (0, tN.jsxs)(yM.e, {
        as: "button",
        level: 3,
        type: "button",
        className: MM()("BedwarsTile", "BedwarsEditTile", ye),
        onContextMenu: ee => {
          ee.preventDefault()
        },
        ...se,
        children: [(0, tN.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Ye
        }), te, (null === (Pe = qe.bedwars) || void 0 === Pe ? void 0 : Pe.tiers) && (0, tN.jsx)(Qs.e, {
          owned: qe.bedwars.tiers.owned,
          total: qe.bedwars.tiers.total
        }), (0, tN.jsx)(ms, {
          item: qe
        }), (0, tN.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, tN.jsx)(qt.b, {
            text: null !== (Ne = qe.customTitle) && void 0 !== Ne ? Ne : Me
          })
        }), le]
      })
    }

    function Xs(ee) {
      let {
        shopInfo: Pe,
        categoryKey: Ne,
        editable: qe,
        draft: ye,
        setDraft: Ye,
        touch: te,
        tileStateOf: le,
        currencyOf: Qe,
        keyCodes: xe
      } = ee;
      const {
        t: Re
      } = (0, se.D)(), Le = qe.maxPins, [me, he] = (0, Me.useState)(null), ue = null !== me && ye.includes(me) ? me : null, He = function(ee) {
        const [Pe, Ne] = (0, Me.useState)(null), qe = (0, Me.useRef)(null), ye = (0, Me.useRef)(null), Ye = (0, Me.useRef)(!1), te = (0, Me.useRef)(ee);
        return te.current = ee, (0, Me.useEffect)((() => () => {
          var ee;
          null === (ee = ye.current) || void 0 === ee || ee.abort()
        }), []), {
          dragging: Pe,
          ghostRef: qe,
          onPointerDown: (ee, Pe) => {
            var Me;
            if (Ye.current = !1, Pe.button > 0 || (0, tt.o)(Pe.nativeEvent)) return;
            null === (Me = ye.current) || void 0 === Me || Me.abort();
            const le = new AbortController;
            ye.current = le;
            const se = {
                x: Pe.clientX,
                y: Pe.clientY
              },
              Qe = Pe.pointerId;
            let xe = !1;
            window.addEventListener("pointermove", (Pe => {
              if (Pe.pointerId !== Qe || !xe && (0, xs.e)(se, Pe)) return;
              xe || (xe = !0, Ne({
                pin: ee,
                x: Pe.clientX,
                y: Pe.clientY
              }));
              const Me = qe.current;
              Me && (Me.style.left = `${Pe.clientX}px`, Me.style.top = `${Pe.clientY}px`), te.current(ee, Pe.clientX, Pe.clientY)
            }), {
              signal: le.signal
            });
            const Re = ee => {
              ee.pointerId === Qe && (le.abort(), xe && (Ye.current = !0, Ne(null)))
            };
            window.addEventListener("pointerup", Re, {
              signal: le.signal
            }), window.addEventListener("pointercancel", Re, {
              signal: le.signal
            })
          },
          endsDrag: () => {
            const ee = Ye.current;
            return Ye.current = !1, ee
          }
        }
      }(((ee, Pe, Ne) => {
        var Me;
        const qe = null === (Me = document.elementFromPoint(Pe, Ne)) || void 0 === Me ? void 0 : Me.closest("[data-qb-slot]"),
          te = qe ? Math.min(Number(qe.dataset.qbSlot), ye.length - 1) : -1; - 1 !== te && ye[te] !== ee && Ye(Ys(ye, ee, te))
      })), Xe = Pe[Ne].items;
      if (Ne !== qe.categoryKey) return (0, tN.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, ys.J)(Xe).map((ee => {
          var Pe;
          const Ne = Xe[ee],
            Me = null === (Pe = Ne.bedwars) || void 0 === Pe ? void 0 : Pe.pin,
            qe = void 0 !== Me && ye.includes(Me);
          return (0, tN.jsx)(Hs, {
            itemKey: ee,
            item: Ne,
            className: MM()({
              BedwarsEditTilePinned: qe,
              BedwarsEditTileOff: void 0 === Me || !qe && ye.length >= Le
            }),
            "aria-disabled": void 0 === Me || void 0,
            "aria-pressed": qe,
            corner: null,
            bar: (0, tN.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, tN.jsx)(PN.b, {
                name: qe ? "check" : "plus"
              }), Re(qe ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ee => {
              const Pe = void 0 === Me ? null : function(ee, Pe, Ne) {
                return ee.includes(Pe) ? ee.filter((ee => ee !== Pe)) : ee.length < Ne ? [...ee, Pe] : null
              }(ye, Me, Le);
              Pe ? Ye(Pe) : us(ee.currentTarget)
            }
          }, ee)
        }))
      });
      const de = function(ee) {
          const Pe = new Map;
          for (const {
              categoryKey: Me,
              tab: qe
            }
            of(0, ys.h)(ee)) {
            if (null === qe || "quickBuy" === qe) continue;
            const ye = ee[Me].items;
            for (const ee in ye) {
              var Ne;
              const qe = null === (Ne = ye[ee].bedwars) || void 0 === Ne ? void 0 : Ne.pin;
              void 0 === qe || Pe.has(qe) || Pe.set(qe, {
                categoryKey: Me,
                itemKey: ee
              })
            }
          }
          return Pe
        }(Pe),
        Ve = ye.flatMap((ee => {
          const Ne = de.get(ee);
          return Ne ? [{
            pin: ee,
            ...Ne,
            item: Pe[Ne.categoryKey].items[Ne.itemKey]
          }] : []
        })),
        Fe = function(ee) {
          return (0, ys.J)(ee).filter((Pe => {
            var Ne;
            return void 0 === (null === (Ne = ee[Pe].bedwars) || void 0 === Ne ? void 0 : Ne.pin)
          }))
        }(Xe),
        Se = Math.max(0, Le - Ve.length),
        Ze = He.dragging && de.get(He.dragging.pin),
        je = ee => {
          null !== ue && Ye(Ys(ye, ue, Math.min(ee, ye.length - 1))), he(null)
        };
      return (0, tN.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Ve.map(((ee, Pe) => {
          var Ne, Me;
          let {
            pin: qe,
            itemKey: se,
            item: Le
          } = ee;
          const me = te ? null : null !== (Ne = xe[Pe]) && void 0 !== Ne ? Ne : null;
          return (0, tN.jsx)(Hs, {
            itemKey: se,
            item: Le,
            className: MM()("BedwarsEditTileMovable", `BedwarsTile-${le(Le)}`, {
              BedwarsEditTileSelected: ue === qe,
              BedwarsEditTileDragging: (null === (Me = He.dragging) || void 0 === Me ? void 0 : Me.pin) === qe
            }),
            "data-qb-slot": Pe,
            "data-pad-key": `quickBuy-${qe}`,
            "aria-pressed": ue === qe,
            corner: (0, tN.jsxs)(tN.Fragment, {
              children: [me && (0, tN.jsx)(wy.e, {
                keyCode: me,
                padHidesKey: !0
              }), te && (0, tN.jsx)(PN.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, tN.jsx)(yM.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": Re("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ee => {
                ee.stopPropagation()
              },
              onClick: ee => {
                ee.stopPropagation(), he(null), Ye(ye.filter((ee => ee !== qe)))
              },
              children: (0, tN.jsx)(PN.b, {
                name: "xmark"
              })
            }),
            bar: (0, tN.jsx)(Rs, {
              item: Le,
              state: le(Le),
              currency: Qe(Le)
            }),
            onPointerDown: ee => {
              He.onPointerDown(qe, ee)
            },
            onClick: () => {
              He.endsDrag() || (null === ue || ue === qe ? he(ue === qe ? null : qe) : je(Pe))
            }
          }, qe)
        })), Fe.map(((ee, Pe) => {
          var Ne;
          const Me = Xe[ee],
            qe = te ? null : null !== (Ne = xe[Ve.length + Pe]) && void 0 !== Ne ? Ne : null;
          return (0, tN.jsx)(Hs, {
            itemKey: ee,
            item: Me,
            className: MM()("BedwarsEditTileLocked", `BedwarsTile-${le(Me)}`),
            "data-qb-slot": Ve.length + Pe,
            title: Re("bedwarsShop:luckyLocked"),
            corner: (0, tN.jsxs)(tN.Fragment, {
              children: [qe && (0, tN.jsx)(wy.e, {
                keyCode: qe,
                padHidesKey: !0
              }), Me.badge && (0, tN.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, tN.jsx)(qt.b, {
                  text: Me.badge.text
                })
              })]
            }),
            extra: (0, tN.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, tN.jsx)(PN.b, {
                name: "lock"
              })
            }),
            bar: (0, tN.jsx)(Rs, {
              item: Me,
              state: le(Me),
              currency: Qe(Me)
            }),
            onClick: ee => {
              null === ue ? us(ee.currentTarget) : je(ye.length - 1)
            }
          }, ee)
        })), Array.from({
          length: Se
        }, ((ee, Pe) => (0, tN.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Ve.length + Fe.length + Pe,
          children: (0, tN.jsx)(PN.b, {
            name: "plus"
          })
        }, Pe))), He.dragging && Ze && (0, tN.jsx)("span", {
          ref: He.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: He.dragging.x,
            top: He.dragging.y
          },
          children: (0, tN.jsx)(et, {
            item: Pe[Ze.categoryKey].items[Ze.itemKey]
          })
        })]
      })
    }
    var ds = Ne(2681);
    const Vs = {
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
      Fs = new Map([
        [ds.h, "shield-halved"],
        [ds.i, "gavel"],
        [ds.j, "hammer"]
      ]);

    function Ss(ee) {
      let {
        tabs: Pe,
        labels: Ne,
        named: Me,
        selectedCategoryKey: qe,
        selectCategory: ye,
        traderDot: Ye,
        disabled: te,
        editKey: le,
        manageLobby: Qe
      } = ee;
      const {
        t: xe
      } = (0, se.D)();
      return (0, tN.jsxs)("nav", {
        className: MM()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Me
        }),
        "data-pad-tabs": "2",
        children: [Pe.map(((ee, Pe) => {
          var le;
          const {
            categoryKey: se,
            tab: Qe
          } = ee, xe = se === qe, Re = Ne[Pe], Le = te(ee);
          return (0, tN.jsxs)(yM.e, {
            level: 3,
            surface: "raised",
            interactive: !Le,
            as: "button",
            type: "button",
            className: MM()("BedwarsShopTab", {
              BedwarsShopTabSelected: xe
            }),
            "aria-label": Me ? void 0 : Re,
            title: Me ? void 0 : Re,
            "aria-pressed": xe,
            disabled: Le,
            "data-pad-tab": !0,
            "data-pad-selected": xe ? "true" : void 0,
            "data-pad-default-focus": xe && (0, lt.f)(se) || void 0,
            onClick: () => {
              ye(se)
            },
            children: [(0, tN.jsx)(PN.b, {
              name: null === Qe ? null !== (le = Fs.get(se)) && void 0 !== le ? le : "list" : Vs[Qe]
            }), Me && (0, tN.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Re
            }), (0, ys.A)(Qe) && !xe && Ye && (0, tN.jsx)(Nt.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, se)
        })), le && (0, tN.jsx)(yM.e, {
          level: 3,
          surface: "raised",
          interactive: !le.disabled,
          as: "button",
          type: "button",
          className: MM()("BedwarsShopTab", {
            BedwarsShopTabSelected: le.editing
          }),
          "aria-label": xe(le.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: xe(le.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": le.editing,
          disabled: le.disabled,
          onClick: le.toggle,
          children: (0, tN.jsx)(PN.b, {
            name: le.editing ? "check" : "pen"
          })
        }), Qe && (0, tN.jsx)(yM.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": xe("lobbyManageEntry:manageLobby"),
          title: xe("lobbyManageEntry:manageLobby"),
          onClick: Qe,
          "data-pad-destructive": !0,
          children: (0, tN.jsx)(PN.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function Zs(ee) {
      var Pe;
      const Ne = function(ee) {
          var Pe;
          const Ne = (0, ys.h)(ee).find((ee => {
              let {
                tab: Pe
              } = ee;
              return "quickBuy" === Pe
            })),
            Me = Ne && (null === (Pe = ee[Ne.categoryKey].bedwars) || void 0 === Pe ? void 0 : Pe.quickBuy);
          return Ne && Me ? {
            categoryKey: Ne.categoryKey,
            ...Me
          } : null
        }(ee),
        [qe, ye] = (0, Me.useState)(null),
        Ye = (0, Me.useRef)(qe);
      Ye.current = qe;
      const te = null === Ne || void 0 === Ne ? void 0 : Ne.pins,
        le = (0, Me.useRef)(te);
      le.current = te;
      const [se, xe] = (0, Me.useState)(null), Re = () => {
        var ee;
        const Pe = Ye.current;
        if (!Pe) return null;
        const Ne = null !== (ee = le.current) && void 0 !== ee ? ee : Pe.from;
        return ts(Pe.pins, Pe.from) || ts(Pe.pins, Ne) ? null : (Qe.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Pe.pins
        }), Ne)
      }, Le = () => {
        const ee = Re();
        ee && xe(ee), ye(null)
      }, me = null !== Ne;
      (0, Me.useEffect)((() => {
        !me && Ye.current && Le()
      }), [me]), (0, Me.useEffect)((() => () => {
        Re()
      }), []);
      const he = null !== se && void 0 !== te && ts(te, se);
      return se && !he && xe(null), {
        editable: Ne,
        saving: he,
        draft: null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.pins) && void 0 !== Pe ? Pe : null,
        setDraft: ee => {
          ye((Pe => Pe && {
            from: Pe.from,
            pins: ee
          }))
        },
        start: () => {
          Ne && ye({
            from: Ne.pins,
            pins: [...Ne.pins]
          })
        },
        finish: Le
      }
    }

    function Ks(ee) {
      let {
        scrollerRef: Pe
      } = ee;
      const Ne = (0, Me.useRef)(null),
        qe = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        const ee = Pe.current,
          Me = Ne.current,
          ye = qe.current;
        if (!ee || !Me || !ye) return;
        const Ye = () => {
          const Pe = ee.clientHeight / Math.max(1, ee.scrollHeight);
          Me.classList.toggle("BedwarsShopScrollbarIdle", ee.scrollHeight - ee.clientHeight <= 1);
          const Ne = Math.max(28, Math.round(Me.clientHeight * Math.min(1, Pe))),
            qe = Math.max(1, ee.scrollHeight - ee.clientHeight);
          ye.style.height = `${Ne}px`, ye.style.transform = `translateY(${Math.round((Me.clientHeight-Ne)*ee.scrollTop/qe)}px)`
        };
        Ye(), ee.addEventListener("scroll", Ye, {
          passive: !0
        });
        const te = new ResizeObserver(Ye);
        return te.observe(ee), ee.firstElementChild && te.observe(ee.firstElementChild), () => {
          ee.removeEventListener("scroll", Ye), te.disconnect()
        }
      }), [Pe]);
      return (0, tN.jsx)("div", {
        ref: Ne,
        className: "BedwarsShopScrollbar",
        onPointerDown: ee => {
          const Ne = Pe.current,
            Me = qe.current;
          if (!Ne || !Me || ee.target !== ee.currentTarget) return;
          const ye = ee.clientY < Me.getBoundingClientRect().top;
          Ne.scrollBy({
            top: (ye ? -1 : 1) * Ne.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, tN.jsx)(yM.e, {
          level: 2,
          surface: "control",
          ref: qe,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ee => {
            const Me = Pe.current,
              ye = Ne.current,
              Ye = qe.current;
            if (!Me || !ye || !Ye) return;
            ee.preventDefault(), ee.stopPropagation(), Ye.setPointerCapture(ee.pointerId);
            const te = ee.clientY,
              le = Me.scrollTop,
              se = (Me.scrollHeight - Me.clientHeight) / Math.max(1, ye.clientHeight - Ye.offsetHeight),
              Qe = ee => {
                Me.scrollTop = le + (ee.clientY - te) * se
              },
              xe = () => {
                Ye.removeEventListener("pointermove", Qe), Ye.removeEventListener("pointerup", xe), Ye.removeEventListener("pointercancel", xe)
              };
            Ye.addEventListener("pointermove", Qe), Ye.addEventListener("pointerup", xe), Ye.addEventListener("pointercancel", xe)
          }
        })
      })
    }
    var zs = Ne(38953),
      Ws = Ne(4631),
      ks = Ne(38947);

    function Ds(ee) {
      let {
        currencyAmounts: Pe,
        fx: Ne,
        onFxEnd: Me
      } = ee;
      return (0, tN.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Pe && vs(Object.keys(Pe)).map((ee => {
          const qe = Pe[ee];
          return qe.hidden ? null : (0, tN.jsx)(ps, {
            currency: ee,
            info: qe,
            fx: Ne.filter((Pe => Pe.currency === ee)),
            onFxEnd: Me
          }, ee)
        }))
      })
    }

    function vs(ee) {
      const Pe = ee => {
        const Pe = ks.e.indexOf(ee);
        return -1 === Pe ? ks.e.length : Pe
      };
      return [...ee].sort(((ee, Ne) => Pe(ee) - Pe(Ne)))
    }

    function ps(ee) {
      var Pe;
      let {
        currency: Ne,
        info: qe,
        fx: ye,
        onFxEnd: Ye
      } = ee;
      const te = (0, Me.useRef)(null),
        le = (0, Me.useRef)(null);
      (0, Ws.i)(Ne, le);
      const se = (0, Ws.k)(Ne, qe.amount),
        Qe = null === (Pe = ye.findLast((ee => null === ee.amount))) || void 0 === Pe ? void 0 : Pe.id;
      return (0, Me.useEffect)((() => {
        var ee;
        void 0 !== Qe && (null === (ee = te.current) || void 0 === ee || ee.animate([{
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
      }), [Qe]), (0, tN.jsxs)(yM.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: te,
        className: MM()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === se
        }),
        title: Ne,
        children: [(0, tN.jsx)(Bl, {
          currency: qe,
          className: "BedwarsShopChipIcon",
          iconRef: le
        }), (0, tN.jsx)("b", {
          children: (0, zs.b)(se, 4)
        }), ye.map((ee => (0, tN.jsx)("i", {
          className: null === ee.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Ye(ee.id)
          },
          children: null !== ee.amount && `-${ee.amount}`
        }, ee.id)))]
      })
    }
    const As = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const ns = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let Us = !1;

    function ws() {
      return !Us
    }
    const Es = ["upgrades", "luckyUpgrades"],
      Ts = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function os(ee) {
      var Pe, Ne, qe;
      const {
        shopInfo: ye,
        selectedCategoryKey: Ye,
        selectCategory: te,
        canAfford: le,
        currencyAmounts: Qe,
        awaitingPurchase: xe,
        message: Re,
        renderCategoryRows: me,
        manageLobby: he
      } = ee, {
        t: ue
      } = (0, se.D)(), {
        isTouchScreen: He
      } = (0, Le.m)(["isTouchScreen"]), Xe = !0 === (null === (Pe = (0, ls.f)()) || void 0 === Pe ? void 0 : Pe.goldDot), de = (0, Me.useContext)(Ms), Ve = (0, nq.l)(ys.d), Fe = (0, ys.b)(ye, Ve), Se = (0, ys.D)(ye, Fe), Ze = (0, ys.R)(ye, Fe, Ve), je = (0, Me.useRef)(null), Ke = (0, Me.useRef)(null), ze = (0, Me.useRef)(null), We = (0, Me.useRef)(0), [ke, De] = (0, Me.useState)(null), [Je, ve] = (0, Me.useState)([]), [pe, Ae] = (0, Me.useState)([]), ne = Zs(ye), Ue = ne.draft, we = (0, ys.h)(ye), Ee = (0, Me.useRef)(null), Te = we.map((ee => {
        var Pe;
        let {
          categoryKey: Ne,
          tab: Me
        } = ee;
        return ue(null === Me ? null !== (Pe = ye[Ne].customTitle) && void 0 !== Pe ? Pe : Ne : `bedwarsShop:${Me}`)
      })), oe = [...Te, he && "manageLobby", ne.editable && "editQuickBuy", Ue && "editing"].join(), ge = function(ee, Pe) {
        const [Ne, qe] = (0, Me.useState)(""), [ye, Ye] = (0, Me.useState)("measureIcons"), te = (0, Me.useRef)(0), [le, se] = (0, Me.useState)(""), Qe = `${Ne}|${Pe}`, xe = (0, Me.useRef)(null);
        return (0, Me.useLayoutEffect)((() => {
          const Pe = ee.current;
          if (!Pe) return;
          const Ne = new ResizeObserver((() => {
            var ee, Ne;
            const Me = Pe.querySelector(As);
            qe(`${Pe.offsetWidth}:${null!==(ee=null===Me||void 0===Me?void 0:Me.offsetWidth)&&void 0!==ee?ee:0}x${null!==(Ne=null===Me||void 0===Me?void 0:Me.offsetHeight)&&void 0!==Ne?Ne:0}`)
          }));
          return Ne.observe(Pe), xe.current = Ne, () => {
            Ne.disconnect(), xe.current = null
          }
        }), [ee]), (0, Me.useLayoutEffect)((() => {
          var Pe;
          const Ne = xe.current,
            Me = null === (Pe = ee.current) || void 0 === Pe ? void 0 : Pe.querySelector(As);
          if (Ne && Me) return Ne.observe(Me), () => {
            Ne.unobserve(Me)
          }
        }), [ee, Pe]), (0, Me.useLayoutEffect)((() => {
          Ye("measureIcons")
        }), [Ne, Pe]), (0, Me.useLayoutEffect)((() => {
          const Pe = ee.current;
          if (Pe && 0 !== Pe.offsetWidth)
            if ("measureIcons" === ye) te.current = Pe.offsetHeight, Ye("measureNames");
            else if ("measureNames" === ye) {
            se(Qe);
            const ee = Pe.querySelector(".BedwarsShopTabs"),
              Ne = Pe.getBoundingClientRect().right - parseFloat(getComputedStyle(Pe).paddingRight),
              Me = Pe.scrollWidth > Pe.clientWidth + 1 || null !== ee && ee.getBoundingClientRect().right > Ne + 1;
            Ye(Pe.offsetHeight > te.current || Me ? "icons" : "names")
          }
        }), [ye, Ne, ee, Qe]), {
          named: "names" === ye || "measureNames" === ye,
          settled: ("names" === ye || "icons" === ye) && le === Qe
        }
      }(Ee, oe), Ge = function(ee, Pe, Ne, qe, ye) {
        const [Ye, te] = (0, Me.useState)(""), [le, se] = (0, Me.useState)(!1);
        return (0, Me.useLayoutEffect)((() => {
          const Pe = ee.current;
          if (!Pe) return;
          const Ne = new ResizeObserver((() => {
            te(`${Pe.offsetWidth}x${Pe.offsetHeight}`)
          }));
          return Ne.observe(Pe), () => {
            Ne.disconnect()
          }
        }), [ee]), (0, Me.useLayoutEffect)((() => {
          se(!1)
        }), [Ye, qe]), (0, Me.useLayoutEffect)((() => {
          const ee = Pe.current,
            Me = Ne.current;
          !le && ye && ee && Me && ee.offsetHeight > 0 && Me.offsetHeight > ee.offsetHeight + 1 && se(!0)
        }), [Pe, Ne, le, ye, Ye, qe]), le
      }(je, Ke, ze, `${Ze}|${oe}`, ge.settled), re = null === (Ne = we.find((ee => ee.categoryKey === Ye))) || void 0 === Ne ? void 0 : Ne.tab, Be = (0, ys.v)(null !== re && void 0 !== re ? re : null), Ce = ye[Ye].items, fe = (0, ys.l)(Ce), Ie = (0, ys.J)(Ce), ie = (0, ys.Q)(ye, Ye, Ve), Oe = ee => le(ee, (0, iY.c)(ee, null)), ce = ee => ee.currency ? null === Qe || void 0 === Qe ? void 0 : Qe[ee.currency] : void 0, ae = (0, Me.useRef)({
        props: ee,
        items: Ce,
        selectedTab: re
      });
      ae.current = {
        props: ee,
        items: Ce,
        selectedTab: re
      }, (0, Me.useEffect)((() => {
        var ee;
        null === (ee = Ke.current) || void 0 === ee || ee.scrollTo({
          top: 0
        }), De(null)
      }), [Ye]), (0, qs.d)((ee => !He && Ts.includes(ee.code) && !ee.ctrlKey && !ee.altKey && !ee.metaKey && !(0, Ns.isTypingInInput)()), (ee => {
        var Pe, Ne;
        (ee.stopPropagation(), ee.repeat) || (null === (Pe = Ke.current) || void 0 === Pe || null === (Ne = Pe.querySelector(`.BedwarsTile[data-key-code="${ee.code}"]`)) || void 0 === Ne || Ne.click())
      }));
      const be = ee => {
          ve((Pe => [...Pe, ee]))
        },
        eP = {
          attempt: (ee, Pe, Ne) => {
            const {
              props: Me,
              items: qe,
              selectedTab: ye
            } = ae.current, Ye = qe[ee];
            if (!Ye) return !1;
            if (Ne && Me.awaitingPurchase) return !0;
            const te = (0, iY.c)(Ye, null),
              le = (0, ys.N)(Ye, Me.canAfford(Ye, te));
            if ("buy" !== le) return Pe.animate([{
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
            }), "short" === le && Ye.currency && be({
              id: We.current++,
              currency: Ye.currency,
              amount: null
            }), !1;
            Me.buy(ee, Ye), Pe.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Ye.currency && te > 0 && be({
              id: We.current++,
              currency: Ye.currency,
              amount: te
            });
            const se = Pe.querySelector(".BedwarsTileArtBox");
            if (se && ye && !Es.includes(ye)) {
              const ee = se.getBoundingClientRect(),
                Pe = {
                  id: We.current++,
                  item: Ye,
                  left: ee.left,
                  top: ee.top,
                  size: ee.width,
                  drop: window.innerHeight - ee.top
                };
              Ae((ee => [...ee, Pe]))
            }
            return !0
          },
          showTip: (ee, Pe) => {
            if (null === ee || null === Pe) return void De(null);
            const Ne = Pe.getBoundingClientRect();
            De({
              itemKey: ee,
              left: Ne.left + Ne.width / 2,
              top: Ne.top,
              bottom: Ne.bottom
            })
          }
        },
        PP = (ee, Pe, Ne) => {
          var Me;
          const qe = Ce[Pe];
          return (0, tN.jsx)(hs, {
            itemKey: Pe,
            keyCode: null !== (Me = Ts[Ne]) && void 0 !== Me ? Me : null,
            touch: He,
            item: qe,
            state: (0, ys.N)(qe, Oe(qe)),
            currency: ce(qe),
            waiting: xe,
            actions: eP
          }, ee)
        },
        NP = ne.editable,
        MP = NP && {
          editing: null !== Ue,
          disabled: ne.saving,
          toggle: () => {
            null === Ue ? ne.start() : ne.finish(), te(NP.categoryKey)
          }
        },
        qP = ke ? Ce[ke.itemKey] : void 0;
      ! function(ee, Pe) {
        const Ne = (0, Me.useRef)(ee);
        Ne.current = ee, (0, Me.useEffect)((() => {
          const ee = () => {
            Us = Ne.current, Pe(null)
          };
          return window.addEventListener("pointerdown", ee, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ee, {
              capture: !0
            }), Us = !1
          }
        }), [Pe])
      }(void 0 !== qP, De);
      const yP = {
        "--bwRows": Se,
        "--bwCols": Fe.columns,
        "--bwTileMinW": `${Fe.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, tN.jsxs)("div", {
        ref: je,
        className: MM()("BedwarsShopHost", {
          BedwarsShopTouch: He,
          BedwarsShopScrolls: Ge,
          BedwarsShopFullTiles: Fe.fullTiles
        }),
        style: yP,
        children: [(0, tN.jsxs)(yM.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: MM()("BedwarsShop", {
            BedwarsShopEditing: Ue
          }),
          children: [(0, tN.jsxs)("header", {
            ref: Ee,
            className: "BedwarsShopHead",
            children: [(0, tN.jsx)(Ss, {
              tabs: we,
              labels: Te,
              named: ge.named,
              selectedCategoryKey: Ye,
              selectCategory: te,
              traderDot: Xe,
              disabled: ee => {
                let {
                  categoryKey: Pe,
                  tab: Ne
                } = ee;
                return null !== Ue && ! function(ee, Pe) {
                  return "quickBuy" === ee || Object.values(Pe).some((ee => {
                    var Pe;
                    return void 0 !== (null === (Pe = ee.bedwars) || void 0 === Pe ? void 0 : Pe.pin)
                  }))
                }(Ne, ye[Pe].items)
              },
              editKey: MP,
              manageLobby: he
            }), Ue && NP && MP && (0, tN.jsx)(ss, {
              count: Ue.length,
              max: NP.maxPins,
              canReset: !ts(Ue, NP.defaults),
              onReset: () => {
                ne.setDraft([...NP.defaults])
              },
              onDone: MP.toggle
            }), !Ue && (0, tN.jsx)(Ds, {
              currencyAmounts: Qe,
              fx: Je,
              onFxEnd: ee => {
                ve((Pe => Pe.filter((Pe => Pe.id !== ee))))
              }
            }), (0, tN.jsx)("div", {
              ref: de,
              className: "BedwarsShopClose"
            })]
          }), (0, tN.jsxs)(yM.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": Ze
            },
            children: [(0, tN.jsx)("div", {
              ref: ze,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, tN.jsx)("div", {
              ref: Ke,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                De(null)
              },
              children: (0, tN.jsxs)("div", {
                className: MM()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, ys.q)(Ce)
                }),
                children: [Be && (0, tN.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: me()
                }), fe.length > 0 && (0, tN.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": fe.length
                  },
                  children: fe.map(((ee, Pe) => {
                    let {
                      stat: Ne,
                      itemKey: Me
                    } = ee;
                    return PP(Ne, Me, Pe)
                  }))
                }), Ue && NP && !Be && (0, tN.jsx)(Xs, {
                  shopInfo: ye,
                  categoryKey: Ye,
                  editable: NP,
                  draft: Ue,
                  setDraft: ne.setDraft,
                  touch: He,
                  tileStateOf: ee => (0, ys.N)(ee, Oe(ee)),
                  currencyOf: ce,
                  keyCodes: Ts
                }, Ye), !Ue && !Be && (0, tN.jsx)("div", {
                  className: MM()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== ie
                  }),
                  style: null === ie ? void 0 : {
                    "--bwGridRows": ie
                  },
                  children: Ie.map(((ee, Pe) => PP(ee, ee, fe.length + Pe)))
                })]
              })
            }), (0, tN.jsx)(Ks, {
              scrollerRef: Ke
            })]
          }), Re]
        }), ke && qP && (0, tN.jsxs)(yM.e, {
          level: 3,
          surface: "page",
          className: MM()("BedwarsShopTip", {
            BedwarsShopTipBelow: ke.top < 120
          }),
          style: {
            "--bwTipX": `${ke.left}px`,
            top: ke.top < 120 ? ke.bottom : ke.top
          },
          children: [(0, tN.jsx)("b", {
            children: (0, tN.jsx)(qt.b, {
              text: null !== (qe = qP.customTitle) && void 0 !== qe ? qe : ke.itemKey
            })
          }), (0, tN.jsx)(qt.b, {
            text: qP.description
          })]
        }), pe.map((ee => (0, tN.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ee.left,
            top: ee.top,
            width: ee.size,
            height: ee.size,
            "--bwDrop": `${ee.drop}px`
          },
          onAnimationEnd: () => {
            Ae((Pe => Pe.filter((Pe => Pe.id !== ee.id))))
          },
          children: ee.item.image && (0, tN.jsx)(et, {
            item: ee.item
          })
        }, ee.id)))]
      })
    }

    function gs(ee) {
      let {
        currency: Pe,
        info: Ne,
        smaller: qe,
        show: ye
      } = ee;
      const Ye = (0, Me.useRef)(null);
      (0, Ws.i)(Pe, Ye, ye);
      const te = (0, Ws.k)(Pe, Ne.amount);
      return (0, tN.jsxs)("div", {
        className: MM()("ShopCurrencyDiv", {
          SmallText: qe
        }),
        children: [(0, tN.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, tN.jsx)("div", {
            ref: Ye,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Ne.iconColour
            },
            children: (0, tN.jsx)(rl, {
              iconName: Ne.icon
            })
          }), "\xa0", (0, zs.b)(te, 6)]
        }), void 0 !== Ne.subtext && Ne.subtext.length > 0 && (0, tN.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, tN.jsx)(qt.b, {
            text: Ne.subtext
          })
        })]
      })
    }
    class Gs {
      constructor(ee) {
        this.info = ee
      }
      static fromShopInfo(ee) {
        const Pe = {};
        for (const Ne in ee) {
          const Me = !0 === ee[Ne].redDot && !0 !== ee[Ne].forceRemoveRedDot;
          Pe[Ne] = {
            redDot: Me,
            items: {}
          };
          for (const qe in ee[Ne].items) {
            const Me = ee[Ne].items[qe],
              ye = !0 === Me.redDot && !0 !== Me.forceRemoveRedDot;
            Pe[Ne].items[qe] = {
              redDot: ye
            }
          }
        }
        return new Gs(Pe)
      }
      anyCategoryHasRedDots() {
        for (const ee in this.info)
          if (this.categoryHasRedDot(ee)) return !0;
        return !1
      }
      doesCategoryExist(ee) {
        return !(0, Xe.B)(this.info[ee])
      }
      categoryHasRedDot(ee) {
        return !0 === this.info[ee].redDot
      }
      updateCategoryRedDot(ee, Pe) {
        this.info[ee].redDot = Pe
      }
      doesItemExist(ee, Pe) {
        return this.doesCategoryExist(ee) && !(0, Xe.B)(this.info[ee].items[Pe])
      }
      itemHasRedDot(ee, Pe) {
        return !0 === this.info[ee].items[Pe].redDot
      }
      updateItemRedDot(ee, Pe, Ne) {
        this.info[ee].items[Pe].redDot = Ne
      }
      shallowCopy() {
        return new Gs(this.info)
      }
    }

    function rs(ee, Pe) {
      return `${ee}\x1f${Pe}`
    }

    function Bs(ee, Pe, Ne) {
      const Me = Gs.fromShopInfo(ee);
      for (const te in ee) {
        var qe;
        if (Ne.doesCategoryExist(te)) {
          (null === (qe = Pe[te]) || void 0 === qe ? void 0 : qe.redDot) === ee[te].redDot && Me.updateCategoryRedDot(te, Ne.categoryHasRedDot(te));
          for (const qe in ee[te].items) {
            var ye, Ye;
            Ne.doesItemExist(te, qe) && ((null === (ye = Pe[te]) || void 0 === ye || null === (Ye = ye.items[qe]) || void 0 === Ye ? void 0 : Ye.redDot) === ee[te].items[qe].redDot && Me.updateItemRedDot(te, qe, Ne.itemHasRedDot(te, qe)))
          }
        }
      }
      return Me
    }

    function Cs(ee, Pe, Ne, Me, qe) {
      if (null !== Pe && !Me) return Pe;
      if (null === Ne || !ee[Ne] || qe && !Me) {
        const Pe = (0, ys.n)(ee);
        return Pe.length > 0 ? Pe[0] : null
      }
      return Ne
    }

    function fs(ee, Pe, Ne) {
      if ((0, Xe.B)(ee) || 0 === Object.keys(ee).length) return {
        shopInfo: {},
        redDotInfo: Gs.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Me,
        autoSelectCategory: qe
      } = function(ee) {
        const Pe = de.siteUsedData[de.siteUsed].adConfig.showRewardedAds,
          Ne = {};
        let Me = null;
        for (const qe in ee) {
          const ye = ee[qe],
            Ye = {};
          let te = !1;
          for (const ee in ye.items) {
            const Ne = ye.items[ee];
            (0, iY.j)(Ne, Pe) && (Ye[ee] = Ne, te = !0)
          }
          te && (Ne[qe] = {
            ...ye,
            items: Ye
          }, !0 === ye.autoSelectCategory && (Me = qe))
        }
        return {
          shopInfo: Ne,
          autoSelectCategory: Me
        }
      }(ee);
      return {
        shopInfo: Me,
        redDotInfo: Bs(Me, Pe.shopInfo, Pe.redDotInfo),
        selectedCategoryKey: Cs(Me, qe, Pe.selectedCategoryKey, Ne, (0, ys.r)(Me) && !(0, ys.r)(Pe.shopInfo))
      }
    }

    function Is(ee, Pe, Ne, Me, qe) {
      const ye = {},
        Ye = (ee, Pe, Ye, te) => {
          var le, se;
          const Qe = rs(ee, Pe),
            xe = null !== (le = Ne[Qe]) && void 0 !== le ? le : Ne[Pe];
          if (null !== (se = te.userInput) && void 0 !== se && se.type) switch (te.userInput.type) {
            case "dropdown": {
              var Re;
              const ee = !xe || !te.userInput.dropdownOptions.some((ee => (0, iY.d)(ee) === xe)),
                Pe = te.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Ye || void 0 === Ye || null === (Re = Ye.userInput) || void 0 === Re ? void 0 : Re.type) || JSON.stringify(Ye.userInput.dropdownOptions) !== JSON.stringify(te.userInput.dropdownOptions)),
                Ne = te.userInput,
                Me = !(0, Xe.B)(Ne.initialValue) && Ne.dropdownOptions.some((ee => (0, iY.d)(ee) === Ne.initialValue));
              var Le;
              if (ee || Pe)
                if (Me) ye[Qe] = null !== (Le = te.userInput.initialValue) && void 0 !== Le ? Le : null;
                else te.userInput.dropdownOptions.length > 0 ? ye[Qe] = (0, iY.d)(te.userInput.dropdownOptions[0]) : ye[Qe] = null;
              else ye[Qe] = xe;
              return
            }
            case "text":
            case "number":
              var me, he, ue;
              if ((null === Ye || void 0 === Ye ? void 0 : Ye.userInput) !== te.userInput) ye[Qe] = null !== (me = null !== (he = te.userInput.initialValue) && void 0 !== he ? he : xe) && void 0 !== me ? me : "";
              else ye[Qe] = null !== (ue = null !== xe && void 0 !== xe ? xe : te.userInput.initialValue) && void 0 !== ue ? ue : "";
              return;
            case "color":
              var He, de, Ve;
              if ((null === Ye || void 0 === Ye ? void 0 : Ye.userInput) !== te.userInput) ye[Qe] = null !== (He = null !== (de = te.userInput.initialValue) && void 0 !== de ? de : xe) && void 0 !== He ? He : "#000000";
              else ye[Qe] = null !== (Ve = null !== xe && void 0 !== xe ? xe : te.userInput.initialValue) && void 0 !== Ve ? Ve : "#000000";
              return;
            case "player": {
              const ee = (0, iY.h)(Me, qe, te.userInput);
              return void(xe && ee.includes(xe) ? ye[Qe] = xe : ye[Qe] = ee.length > 0 ? ee[0] : null)
            }
          }
        };
      for (const le in ee)
        for (const Ne in ee[le].items) {
          var te;
          const Me = ee[le].items[Ne];
          Ye(le, Ne, null === (te = Pe[le]) || void 0 === te ? void 0 : te.items[Ne], Me)
        }
      return ye
    }
    const is = (0, Me.memo)((function(ee) {
      let {
        show: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), qe = (0, cM.i)("players", bs), ye = (0, cM.i)("players", eQ), Ye = (0, st.b)(), [le, xe] = (0, Me.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Gs.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Re = (0, Me.useRef)(""), Le = (0, Me.useRef)(null), he = (0, Me.useRef)(0), Xe = (0, Me.useRef)(void 0), de = (0, Me.useRef)(null), Ve = (0, Me.useRef)(le), Fe = (0, Me.useRef)(null), Se = (0, Me.useRef)(!1), Ze = le.redDotInfo.anyCategoryHasRedDots(), [je, Ke] = (0, Me.useState)(null), ze = (0, Me.useRef)(!1);
      let We = !1,
        ke = 0,
        De = 0;
      if (le.currencyAmounts) {
        for (const ee in le.currencyAmounts) {
          var Je;
          const Pe = le.currencyAmounts[ee];
          Pe.hidden || (ke++, (null === (Je = Pe.subtext) || void 0 === Je ? void 0 : Je.length) > 0 && De++)
        }
        We = ke + De > 4
      }(0, Me.useEffect)((() => {
        vq.l.Dx("showShopIconRedDot", Ze, !0)
      }), [Ze]), (0, Me.useEffect)((() => {
        Qe.gameBridge.send("setShopOpen", Pe), Pe || (clearTimeout(Xe.current), xe((ee => ee.awaitingPurchase ? {
          ...ee,
          awaitingPurchase: !1
        } : ee)))
      }), [Pe]), (0, Me.useEffect)((() => () => {
        Qe.gameBridge.send("setShopOpen", !1), clearTimeout(Xe.current)
      }), []), (0, Me.useEffect)((() => {
        var ee;
        Ve.current = le, (0, ls.c)((null !== (ee = Fe.current) && void 0 !== ee ? ee : le).shopInfo, le.currencyAmounts)
      }), [le]), (0, Me.useEffect)((() => {
        if (null === je) return;
        return (0, tt.c)("pointerdown", (ee => {
          const Pe = ee.target;
          null !== Pe && void 0 !== Pe && Pe.closest(".ShopItem") || Ke(null)
        }))
      }), [je]);
      const ve = ee => {
          xe((Pe => ({
            ...Pe,
            ...ee
          })))
        },
        pe = ee => {
          var Pe;
          clearTimeout(null === (Pe = le.onBoughtInfo) || void 0 === Pe ? void 0 : Pe.timeout);
          const Ne = setTimeout((() => {
            ve({
              onBoughtInfo: null
            })
          }), xt.d);
          Re.current = ee, ve({
            onBoughtInfo: {
              text: ee,
              timeout: Ne,
              categoryKey: Le.current
            }
          })
        },
        Ae = ee => {
          const Pe = fs(ee, le, !0);
          return (0 === Object.keys(Pe.shopInfo).length || Se.current && !(0, ys.r)(Pe.shopInfo)) && me.h.closePage(He.k.SHOP), {
            ...Pe,
            userInputsPerItem: Is(Pe.shopInfo, le.shopInfo, le.userInputsPerItem, qe, ye)
          }
        },
        ne = () => {
          var ee;
          return null !== (ee = Fe.current) && void 0 !== ee ? ee : le
        },
        Ue = ee => {
          const Pe = ne(),
            Ne = fs(ee, Pe, !1);
          Fe.current = Ne, (0, ls.c)(Ne.shopInfo, Ve.current.currencyAmounts);
          const Me = Ne.redDotInfo.anyCategoryHasRedDots();
          Me !== Pe.redDotInfo.anyCategoryHasRedDots() && vq.l.Dx("showShopIconRedDot", Me, !0)
        },
        we = () => {
          const ee = Fe.current;
          null !== ee && (Fe.current = null, xe((Pe => {
            const Ne = Is(ee.shopInfo, Pe.shopInfo, Pe.userInputsPerItem, qe, ye);
            return {
              ...Pe,
              ...ee,
              userInputsPerItem: Ne
            }
          })))
        },
        Ee = (ee, Pe, Ne) => {
          const Me = le.selectedCategoryKey,
            qe = rs(Me, ee),
            ye = null !== Ne && void 0 !== Ne ? Ne : le.userInputsPerItem[qe],
            Ye = {
              categoryKey: Me,
              itemKey: ee,
              userInput: ye
            };
          if (Le.current = Me, Pe.isRewardedAd) {
            if (Date.now() - he.current < 5e3) return;
            (0, vM.ob)((() => {
              var Ne, Me, ye;
              console.log("bought rewarded ad");
              const te = Fe.current,
                le = (null !== te && void 0 !== te ? te : Ve.current).shopInfo,
                se = Ye.categoryKey ? null === (Ne = le[Ye.categoryKey]) || void 0 === Ne ? void 0 : Ne.items[ee] : null;
              if (!se || !se.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Me = Pe.userInput) || void 0 === Me ? void 0 : Me.type) === (null === se || void 0 === se || null === (ye = se.userInput) || void 0 === ye ? void 0 : ye.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: xe,
                userInputsPerItem: Re
              } = Ve.current, Le = ge.current;
              Ye.userInput = (null === te ? Re : Is(te.shopInfo, xe, Re, Le.playerIds, Le.localPlayerId))[qe], Qe.gameBridge.send("buyShopItem", Ye), Pe.onBoughtMessage && pe(Pe.onBoughtMessage)
            })), he.current = Date.now()
          } else {
            Qe.gameBridge.send("buyShopItem", Ye), ve({
              awaitingPurchase: !0
            }), clearTimeout(Xe.current), Xe.current = setTimeout((() => {
              de.current = null, ve({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ee = (0, iY.c)(Pe, ye);
            if (de.current = null, !isNaN(ee) && (0, xt.k)(le.currencyAmounts, Pe.currency)) {
              0 !== ee && (de.current = {
                currency: Pe.currency,
                amountBefore: le.currencyAmounts[Pe.currency].amount
              });
              const Ne = {
                ...le.currencyAmounts
              };
              Ne[Pe.currency].amount -= ee, ve({
                currencyAmounts: Ne
              })
            }
            Pe.onBoughtMessage && pe(Pe.onBoughtMessage)
          }
        },
        Te = (ee, Pe) => {
          if (null === Pe || !ee.shopInfo[Pe]) return ee;
          let Ne = ee.redDotInfo;
          return Ne.categoryHasRedDot(Pe) && (Ne.updateCategoryRedDot(Pe, !1), Ne = Ne.shallowCopy()), {
            ...ee,
            selectedCategoryKey: Pe,
            redDotInfo: Ne
          }
        },
        oe = ee => {
          we(), xe((Pe => Te(Pe, ee)))
        };
      (0, ue.i)(lt.i, (() => {
        we(), xe((ee => {
          const Pe = (0, lt.j)((0, ys.n)(ee.shopInfo), ee.selectedCategoryKey, (Pe => (0, lt.g)(ee.shopInfo[Pe].items)));
          return Pe === ee.selectedCategoryKey ? ee : Te(ee, Pe)
        }))
      })), (0, ue.i)("showShopFromServer", (ee => {
        let {
          toggle: Ne,
          zq: Me
        } = ee;
        const qe = 0 !== Object.keys(ne().shopInfo).length;
        Me && oe(Me), !qe || Ne && Pe ? me.h.closePage(He.k.SHOP) : me.h.openPage(He.k.SHOP)
      })), (0, ue.i)(xt.l, (ee => {
        oe(ee), me.h.openPage(He.k.SHOP)
      })), (0, ue.i)("closeShopOnDamaged", (() => {
        Pe && me.h.close()
      })), (0, ue.i)("overShopInfo", (ee => {
        pe(ee)
      })), (0, te.h)("currencyAmounts", (ee => {
        var Pe;
        const Ne = de.current;
        Ne && (null === ee || void 0 === ee || null === (Pe = ee[Ne.currency]) || void 0 === Pe ? void 0 : Pe.amount) === Ne.amountBefore ? ve({
          currencyAmounts: ee
        }) : (de.current = null, ve({
          currencyAmounts: ee,
          awaitingPurchase: !1
        }))
      })), (0, te.h)("shopInfo", (ee => {
        Pe ? ve({
          ...Ae(ee),
          awaitingPurchase: !1
        }) : Ue(ee)
      })), (0, Me.useLayoutEffect)((() => {
        Pe && (Se.current = (0, ys.r)(ne().shopInfo), we())
      }), [Pe]);
      const ge = (0, Me.useRef)({
        playerIds: qe,
        localPlayerId: ye
      });
      (0, Me.useEffect)((() => {
        ge.current.playerIds === qe && ge.current.localPlayerId === ye || (ge.current = {
          playerIds: qe,
          localPlayerId: ye
        }, Pe ? xe((ee => {
          const Pe = Ae(ee.shopInfo);
          return {
            ...ee,
            ...Pe
          }
        })) : Ue(ne().shopInfo))
      }), [qe, ye]);
      const Ge = le.selectedCategoryKey,
        re = (0, Hl.e)(),
        Be = (ee, Pe) => (0, xt.g)(le.currencyAmounts, ee, Pe),
        Ce = (ee, Pe) => {
          var Ne, Me, qe;
          const ye = rs(Ge, ee),
            Ye = le.shopInfo[Ge].items[ee],
            te = re ? Ye : function(ee) {
              var Pe, Ne, Me, qe, ye;
              const Ye = ee.ifHyperRankUnsold;
              if (!Ye) return ee;
              return {
                ...ee,
                canBuy: null !== (Pe = Ye.canBuy) && void 0 !== Pe ? Pe : ee.canBuy,
                buyButtonText: null !== (Ne = Ye.buyButtonText) && void 0 !== Ne ? Ne : ee.buyButtonText,
                customTitle: null !== (Me = Ye.customTitle) && void 0 !== Me ? Me : ee.customTitle,
                description: null !== (qe = Ye.description) && void 0 !== qe ? qe : ee.description,
                hidden: null !== (ye = Ye.hidden) && void 0 !== ye ? ye : ee.hidden
              }
            }(Ye);
          if (te.hidden) return null;
          const se = le.userInputsPerItem[ye],
            Qe = (0, iY.c)(te, se),
            xe = Be(te, Qe),
            Re = te.enchant,
            Le = Re ? (0, VN.sb)(null !== (Ne = te.customTitle) && void 0 !== Ne ? Ne : ee, {
              colour: VN.lb[Re.tier]
            }) : null !== (Me = te.customTitle) && void 0 !== Me ? Me : ee,
            me = Pe => {
              const Ne = null !== Pe && void 0 !== Pe ? Pe : se,
                Me = void 0 !== Pe ? (0, iY.c)(te, Pe) : Qe;
              Be(te, Me) && null !== Ne && Ee(ee, te, Pe);
              let qe = le.redDotInfo;
              qe.itemHasRedDot(Ge, ee) && (qe.updateItemRedDot(Ge, ee, !1), qe = qe.shallowCopy()), ve({
                redDotInfo: qe
              })
            };
          return te.hyperRankOffer && !te.userInput ? (0, tN.jsx)(yt.c, {
            title: Le,
            buttonText: te.buyButtonText,
            onClick: () => {
              me()
            }
          }, ye) : (0, tN.jsxs)(yM.e, {
            level: 3,
            size: "medium",
            interactive: !te.userInput && xe,
            className: MM()("ShopItem", {
              ShopItemNoInput: !te.userInput,
              ShopItemNoInputCanBuy: !te.userInput && xe,
              ShopItemNoInputSelected: te.isSelected,
              ShopItemEnchant: !!Re
            }),
            "data-pad-focusable": !te.userInput || void 0,
            "data-pad-unavailable": !te.userInput && !xe || void 0,
            "data-pad-repeat": null !== (qe = (0, lt.d)(te)) && void 0 !== qe ? qe : void 0,
            "data-pad-repeat-wait": le.awaitingPurchase || void 0,
            onClick: () => {
              if (Re && ze.current) {
                if (je !== ye) return void Ke(ye);
                Ke(null)
              }
              te.userInput || me()
            },
            onPointerDown: ee => {
              Re && (ze.current = (0, cY.r)(ee))
            },
            onPointerEnter: ee => {
              Re && !(0, cY.r)(ee) && Ke(ye)
            },
            onPointerLeave: ee => {
              Re && !(0, cY.r)(ee) && Ke((ee => ee === ye ? null : ee))
            },
            style: {
              zIndex: Object.keys(le.shopInfo[Ge].items).length - Pe
            },
            children: [le.redDotInfo.itemHasRedDot(Ge, ee) && (0, tN.jsx)(Nt.d, {
              top: "-6px",
              right: "-6px"
            }), te.badge && (0, tN.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, tN.jsx)("div", {
                className: MM()("ShopBadgeMain", te.badge.type),
                children: (0, tN.jsx)(qt.b, {
                  text: te.badge.text
                })
              })
            }), (0, tN.jsx)("div", {
              className: "ShopItemLeft",
              children: te.image && (0, tN.jsx)(et, {
                item: te,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, tN.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, tN.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, tN.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, tN.jsx)(qt.b, {
                    text: Le
                  })
                }), (0, tN.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, tN.jsx)(qt.b, {
                    text: te.description
                  })
                })]
              }), te.userInput && (0, tN.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ee => {
                  ee.stopPropagation()
                },
                children: [(0, tN.jsx)(cs, {
                  item: te,
                  currInput: se,
                  updateInput: Pe => {
                    ((ee, Pe, Ne) => {
                      const Me = rs(ee, Pe),
                        qe = {
                          ...le.userInputsPerItem
                        };
                      qe[Me] = Ne, ve({
                        userInputsPerItem: qe
                      })
                    })(Ge, ee, Pe)
                  },
                  onSubmit: ee => {
                    me(ee)
                  }
                }), ("dropdown" !== te.userInput.type || !te.userInput.autoSubmit) && (0, tN.jsx)(eN.e, {
                  className: "ItemCostButton",
                  disabled: !xe && null !== se,
                  onClick: () => {
                    me()
                  },
                  children: (0, tN.jsx)(Os, {
                    item: te,
                    cost: Qe,
                    currencyAmounts: le.currencyAmounts
                  })
                })]
              })]
            }), !te.userInput && (0, tN.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, tN.jsx)(Os, {
                item: te,
                cost: Qe,
                currencyAmounts: le.currencyAmounts
              })
            }), Re && je === ye && (0, tN.jsxs)(yM.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, tN.jsx)(qt.b, {
                text: Le
              }), (0, tN.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, tN.jsx)(qt.b, {
                  text: (0, OY.b)("", Re.enchantments, Re.enchantmentData)
                })
              })]
            })]
          }, ye)
        },
        fe = function(ee) {
          for (const Pe in ee)
            if (ee[Pe].smp) return !0;
          return !1
        }(le.shopInfo),
        Ie = vt(le.shopInfo, Ge),
        ie = function(ee, Pe) {
          var Ne;
          return !!Pe && !(null === (Ne = ee[Pe]) || void 0 === Ne || !Ne.loadout)
        }(le.shopInfo, Ge),
        Oe = () => {
          (0, Qt.i)({
            page: (0, Qt.e)(),
            source: "shop"
          })
        },
        ce = (0, ys.r)(le.shopInfo),
        ae = ce && Pe,
        be = () => {
          var ee, Ne;
          return (0, tN.jsxs)(tN.Fragment, {
            children: [(null === (ee = le.shopInfo[Ge]) || void 0 === ee ? void 0 : ee.description) && (0, tN.jsx)(yM.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, tN.jsx)(qt.b, {
                text: le.shopInfo[Ge].description
              })
            }), Pe && (0, tN.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, xt.m)(null === (Ne = le.shopInfo[Ge]) || void 0 === Ne ? void 0 : Ne.items).map(((ee, Pe) => Ce(ee, Pe)))
            })]
          })
        },
        eP = (0, tN.jsx)("div", {
          className: MM()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== le.onBoughtInfo
          }),
          children: (0, tN.jsx)(qt.b, {
            text: Re.current
          })
        });
      return (0, tN.jsxs)(fY.c, {
        className: MM()("Menu ShopBody", {
          ShopBodyBedwars: ae
        }),
        show: Pe,
        children: [ae && le.shopInfo[Ge] && (0, tN.jsx)(os, {
          shopInfo: le.shopInfo,
          selectedCategoryKey: Ge,
          selectCategory: oe,
          buy: Ee,
          canAfford: Be,
          currencyAmounts: le.currencyAmounts,
          awaitingPurchase: le.awaitingPurchase,
          message: eP,
          renderCategoryRows: be,
          manageLobby: Ye ? Oe : null
        }), 0 !== Object.keys(le.shopInfo).length && !ce && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, tN.jsx)(Mt.e, {
              items: nl(le.shopInfo).map((ee => {
                var Pe;
                return ee === vl ? {
                  id: ee,
                  title: Ne("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: ee,
                  title: Ne(null !== (Pe = le.shopInfo[ee].customTitle) && void 0 !== Pe ? Pe : ee),
                  redDot: le.redDotInfo.categoryHasRedDot(ee)
                }
              })),
              link: Ye ? {
                faIcon: "users-gear",
                title: Ne("lobbyManageEntry:manageLobby"),
                onClick: Oe
              } : void 0,
              selectedItemId: ie ? vl : Ge,
              onClick: ee => {
                ee !== vl ? oe(ee) : ie || oe(pl(le.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, lt.f)(Ge)
            }), (0, tN.jsx)("div", {
              className: "MenuSideBarFooter",
              children: le.currencyAmounts && Object.keys(le.currencyAmounts).map((ee => {
                const Ne = le.currencyAmounts[ee];
                return Ne.hidden ? null : (0, tN.jsx)(gs, {
                  currency: ee,
                  info: Ne,
                  smaller: We,
                  show: Pe
                }, ee)
              }))
            })]
          }), (0, tN.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [fe && (0, tN.jsx)(kl, {
              show: Pe,
              shopInfo: le.shopInfo,
              selectedCategoryKey: Ge,
              buy: (ee, Pe, Ne) => {
                Ee(ee, Pe, Ne)
              },
              canAfford: Be,
              message: le.onBoughtInfo
            }), ie && Pe && (0, tN.jsxs)(tN.Fragment, {
              children: [eP, (0, tN.jsx)(Ol, {
                shopInfo: le.shopInfo,
                selectedCategoryKey: Ge,
                selectCategory: oe,
                buy: Ee,
                canAfford: Be,
                currencyAmounts: le.currencyAmounts
              })]
            }), null === Ie && !ie && (0, tN.jsxs)(tN.Fragment, {
              children: [eP, (0, tN.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, tN.jsx)("div", {
                  className: "ShopItemsInner",
                  children: be()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Os(ee) {
      let {
        item: Pe,
        cost: Ne,
        currencyAmounts: Me
      } = ee;
      const qe = !isNaN(Ne) && 0 !== Ne && (0, xt.k)(Me, Pe.currency);
      let ye = null;
      return Pe.buyButtonText ? ye = Pe.buyButtonText : qe ? (ye = Ne, Pe.sell && (ye = -1 * Ne), ye = ye.toString()) : 0 === Ne ? ye = "Free" : Pe.isRewardedAd && (ye = "Watch ad"), (0, Xe.B)(ye) || " " === ye ? null : (0, tN.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [qe && (0, tN.jsx)("div", {
          style: {
            color: Me[Pe.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, tN.jsx)(rl, {
            iconName: Me[Pe.currency].icon
          })
        }), (0, tN.jsx)("div", {
          className: "BuyItemCost",
          children: (0, tN.jsx)(qt.b, {
            text: ye
          })
        })]
      })
    }

    function cs(ee) {
      let {
        item: Pe,
        currInput: Ne,
        updateInput: qe,
        onSubmit: ye
      } = ee;
      const {
        t: Ye
      } = (0, se.D)(), te = (0, Me.useRef)(null);
      if ((0, Me.useEffect)((() => {
          const ee = te.current;
          ee && ee.value !== Ne && document.activeElement !== ee && (ee.value = null !== Ne && void 0 !== Ne ? Ne : "")
        }), [Ne]), !Pe.userInput) return null;
      let Qe = Pe.userInput;
      if (le.featureFlags.sanitizeShopInput && "text" === Pe.userInput.type && (Qe = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Qe.type || "number" === Qe.type) {
        var xe, Re;
        console.assert(void 0 !== Ne, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Pe)}`);
        const ee = "text" === Qe.type && Qe.wordCharsOnly;
        return (0, tN.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, tN.jsx)(MN.b, {
            className: "ShopItemUserInputText",
            placeholderText: Ye(Qe.placeholderText),
            defaultValue: Ne,
            domRef: te,
            onValueChange: (Pe, Ne) => {
              !0 === ee && (Pe = (0, RP.$)(Pe)), te.current.value = Pe, qe(Pe)
            },
            onEnter: ye,
            type: Qe.type
          }, (null !== (xe = Qe.initialValue) && void 0 !== xe ? xe : "") + (null !== (Re = Qe.placeholderText) && void 0 !== Re ? Re : ""))
        })
      }
      if ("dropdown" === Qe.type) {
        console.assert(void 0 !== Ne, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Pe)}`);
        const ee = Qe.autoSubmit;
        return (0, tN.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, tN.jsx)(iM.d, {
            revealOnOpen: !0,
            options: Qe.dropdownOptions.map((ee => (0, iY.d)(ee))),
            value: Ne,
            onChange: Pe => {
              let {
                value: Ne
              } = Pe;
              qe(Ne), ee && ye(Ne)
            }
          })
        })
      }
      return "player" === Qe.type ? (0, tN.jsx)(as, {
        userInput: Qe,
        currInput: Ne,
        updateInput: qe
      }) : "color" === Qe.type ? (0, tN.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, tN.jsx)("input", {
          type: "color",
          value: Ne,
          onChange: ee => {
            qe(ee.target.value)
          }
        })
      }) : null
    }

    function as(ee) {
      let {
        userInput: Pe,
        currInput: Ne,
        updateInput: Me
      } = ee;
      const qe = (0, cM.m)("players"),
        ye = (0, cM.m)("hiddenPlayerNames"),
        Ye = (0, iY.h)(qe.ids, qe.localId, Pe);
      return (0, tN.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, tN.jsx)(iM.d, {
          revealOnOpen: !0,
          options: Ye.map((ee => {
            const {
              name: Pe
            } = qe.byId[ee];
            return {
              value: ee,
              label: null === Pe ? "" : (0, Yt.g)(Pe, ye)
            }
          })),
          value: Ne,
          onChange: ee => {
            let {
              value: Pe
            } = ee;
            Me(Pe)
          }
        })
      })
    }

    function bs(ee) {
      let {
        ids: Pe
      } = ee;
      return Pe
    }

    function eQ(ee) {
      let {
        localId: Pe
      } = ee;
      return Pe
    }
    var PQ = Ne(38399),
      NQ = Ne(38957),
      MQ = Ne(38682);
    const qQ = (0, Me.lazy)((() => Promise.resolve().then((() => Ne(7308))).then((ee => ee.inGameUiLoaded().then((() => ({
        default: ee.Lobbyleaderboard
      }))))))),
      yQ = (0, Me.lazy)((() => Ne.e(333).then((() => Ne(44596))).then((ee => ({
        default: ee.LobbyManageView
      })))));

    function YQ(ee) {
      let {
        show: Pe
      } = ee;
      return Pe ? (0, tN.jsx)(tQ, {}) : null
    }

    function tQ() {
      const {
        t: ee
      } = (0, se.D)(), Pe = (0, st.b)();
      return (0, tN.jsxs)(Me.Suspense, {
        fallback: (0, tN.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, tN.jsx)(NN.b, {})
        }),
        children: [Pe && (0, tN.jsx)(yQ, {
          leaderboard: (0, tN.jsx)(qQ, {})
        }), !Pe && (0, tN.jsxs)(bP.b, {
          bleed: !0,
          children: [(0, tN.jsx)(MQ.d, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: ee("general:lobby")
            }],
            value: "lobby",
            ariaLabel: ee("general:lobby"),
            onChange: () => {}
          }), (0, tN.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, tN.jsx)(NQ.e, {}), (0, tN.jsx)(qQ, {})]
          })]
        })]
      })
    }
    var lQ = Ne(1663),
      sQ = Ne(5111),
      QQ = Ne(4464);
    const xQ = (0, QQ.c)() ? {
      Label: (0, Me.lazy)((() => Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(359)]).then((() => Ne(44515))).then((ee => ({
        default: ee.AchievementsTabLabel
      }))))),
      Shown: (0, Me.lazy)((() => Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(359)]).then((() => Ne(44515))).then((ee => ({
        default: ee.AchievementsTabShown
      })))))
    } : null;
    const RQ = xQ && {
      Label: function(ee) {
        let {
          nameClassName: Pe
        } = ee;
        const {
          Label: Ne
        } = xQ;
        return (0, tN.jsx)(Me.Suspense, {
          fallback: null,
          children: (0, tN.jsx)(Ne, {
            nameClassName: Pe
          })
        })
      },
      Shown: function(ee) {
        let {
          children: Pe
        } = ee;
        const {
          Shown: Ne
        } = xQ;
        return (0, tN.jsx)(Me.Suspense, {
          fallback: Pe,
          children: (0, tN.jsx)(Ne, {
            children: Pe
          })
        })
      }
    };
    var LQ = Ne(38704),
      mQ = Ne(738),
      hQ = Ne(4875),
      uQ = Ne(5673),
      HQ = Ne(4205),
      XQ = Ne(1163),
      dQ = Ne(38959);
    const VQ = {
      radius: 50,
      min: 36,
      max: 70
    };

    function FQ() {
      const {
        userContext: ee
      } = (0, ye.d)(), Pe = (0, Me.useRef)(null), Ne = (0, uQ.f)("pauseMenu"), qe = (0, XQ.i)("(max-aspect-ratio: 2/3)"), [Ye, te] = (0, Me.useState)(!1), le = (0, Me.useMemo)((() => {
        var Pe;
        return {
          name: ee === YP.NULL_USER_CONTEXT ? "" : ee.getPlayerName(),
          ranks: ee.getPlayerRanks(),
          nameColour: null !== (Pe = ee.getPlayerCosmetics().nameColour) && void 0 !== Pe ? Pe : mQ.c
        }
      }), [ee]), se = ee.getPlayerCosmetics(), Qe = JSON.stringify(se);
      (0, Me.useEffect)((() => {
        var ee;
        null !== (ee = Pe.current) && void 0 !== ee && ee.isReady() && Pe.current.setAllCosmetics(se)
      }), [Qe]);
      const xe = (0, tN.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, tN.jsx)(HQ.e, {
          cosmetics: se
        })
      });
      return Ne || Ye ? (0, tN.jsx)("div", {
        className: "PauseMenuCharacter",
        children: xe
      }) : (0, tN.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, tN.jsx)(hQ.d, {
          ref: Pe,
          owner: "pauseMenu",
          nametag: le,
          zoom: qe ? void 0 : VQ,
          loadingOutfit: se,
          still: !(0, dQ.y)(se),
          onReady: () => {
            Pe.current.setAllCosmetics(se)
          },
          onSetupFailed: () => {
            te(!0)
          }
        })
      })
    }
    var SQ = Ne(4304),
      ZQ = Ne(38980);

    function jQ(ee) {
      let {
        canInvite: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        shownLobbyName: Me
      } = (0, cM.m)("connectedGame"), qe = (0, ZQ.d)();
      return (0, tN.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, tN.jsx)(KQ, {
          gameTitle: qe,
          lobbyName: Me
        }), Pe && (0, tN.jsxs)(eN.Z, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: SQ.f,
          children: [(0, tN.jsx)(PN.b, {
            name: "user-plus"
          }), Ne("general:invite")]
        })]
      })
    }

    function KQ(ee) {
      let {
        gameTitle: Pe,
        lobbyName: Ne
      } = ee;
      const qe = (0, Me.useRef)(null),
        [ye, Ye] = (0, Me.useState)("closed"),
        [te, le] = (0, Me.useState)(!1);
      (0, Me.useLayoutEffect)((() => {
        const ee = qe.current,
          Pe = new ResizeObserver((() => {
            const Pe = Array.from(ee.children).some((ee => ee.scrollWidth > ee.clientWidth));
            le(Pe), Pe || Ye("closed")
          }));
        return Pe.observe(ee), () => {
          Pe.disconnect()
        }
      }), [Pe, Ne]);
      const se = "closed" !== ye && te;
      return (0, tN.jsxs)("div", {
        className: MM()("PauseMenuGameNames", {
          Expandable: te
        }),
        ...te ? (0, eN.jb)() : {},
        "aria-expanded": te ? "open" === ye : void 0,
        onClick: te ? () => {
          Ye("open" === ye ? "closing" : "open")
        } : void 0,
        children: [(0, tN.jsxs)("div", {
          ref: qe,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === ye || void 0,
          children: [(0, tN.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === Pe && (0, tN.jsx)(NN.b, {}), Pe]
          }), Ne && (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, tN.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Ne
            })]
          })]
        }), se && (0, tN.jsxs)("div", {
          className: MM()("PauseMenuGameNamesFull", {
            Closing: "closing" === ye
          }),
          onAnimationEnd: () => {
            "closing" === ye && Ye("closed")
          },
          children: [(0, tN.jsxs)("div", {
            children: [null === Pe && (0, tN.jsx)(NN.b, {}), Pe]
          }), Ne && (0, tN.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Ne
          })]
        })]
      })
    }
    var zQ = Ne(1436),
      WQ = Ne(1403),
      kQ = Ne(4045),
      DQ = Ne(4516);

    function JQ() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, de.isDiscordClient)() ? (0, tN.jsx)(eN.R, {
        onClick: () => {
          (0, vM.v)()
        },
        children: (0, tN.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, tN.jsx)(PN.b, {
            name: "right-from-bracket"
          }), ee("settingsMenu:exitGame")]
        })
      }) : null
    }

    function vQ() {
      const {
        t: ee
      } = (0, se.D)(), {
        userContext: Pe,
        isUserContextUpdating: Ne
      } = (0, ye.d)(), Me = (0, uN.i)({
        enabled: !Ne && !Pe.isLoggedIn()
      });
      return null === Me || 0 === Me.length ? null : (0, tN.jsx)(eN.e, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          me.h.openAccountSettings()
        },
        children: (0, tN.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, tN.jsx)(PN.b, {
            name: "triangle-exclamation"
          }), ee("auth:login")]
        })
      })
    }

    function pQ() {
      const {
        t: ee
      } = (0, se.D)(), {
        userContext: Pe,
        isUserContextUpdating: Ne
      } = (0, ye.d)();
      return Ne ? null : (0, tN.jsx)(eN.e, {
        padKey: "pauseMenu-profile",
        touchPressOn: "pointerup",
        onClick: () => {
          (0, DQ.d)(Pe)
        },
        children: (0, tN.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, tN.jsx)(PN.b, {
            name: "user"
          }), (0, tN.jsx)("span", {
            className: "PauseMenuIconName",
            children: ee("general:profile")
          })]
        })
      })
    }

    function AQ() {
      const {
        userContext: ee
      } = (0, ye.d)(), Pe = ee.getPlayerCosmetics().profileEffect, Ne = Pe ? kQ.e[Pe] : void 0;
      return (0, tN.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Ne && (0, tN.jsx)(Ne, {
          simple: !0
        }), (0, zQ.b)().motion && (0, tN.jsx)(WQ.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var nQ = Ne(4521);

    function UQ() {
      return (0, tN.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function wQ() {
      const ee = (0, rN.J)(),
        {
          view: Pe
        } = (0, hq.q)();
      return {
        shown: (0, hq.k)(Pe),
        badge: null !== ee && void 0 !== ee ? ee : "ready" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? "dot" : null
      }
    }

    function EQ(ee) {
      let {
        badge: Pe
      } = ee;
      return (0, tN.jsxs)(tN.Fragment, {
        children: ["new" === Pe && (0, tN.jsx)(UQ, {}), "dot" === Pe && (0, tN.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var TQ = Ne(4247),
      oQ = Ne(12669);

    function gQ() {
      const {
        gameState: ee
      } = (0, Le.m)(["gameState"]), Pe = (0, te.j)("lobbyLeaderboardInfo"), Ne = (0, te.j)("lobbyManage");
      return (0, oQ.g)(ee, {
        lobbyLeaderboardInfo: Pe,
        lobbyManage: Ne
      })
    }

    function GQ(ee) {
      let {
        action: Pe
      } = ee;
      const {
        isTouchScreen: Ne
      } = (0, Le.m)(["isTouchScreen"]), Me = (0, Ze.v)();
      return Ne && !Me ? null : (0, tN.jsx)(wy.e, {
        className: "PauseMenuKey",
        noaAction: Pe,
        padHidesKey: !0
      })
    }

    function rQ(ee) {
      let {
        page: Pe,
        icon: Ne,
        Button: Me = eN.e,
        className: qe,
        title: ye,
        analyticsClick: Ye,
        padDefaultFocus: te,
        children: le
      } = ee;
      return (0, tN.jsx)(Me, {
        className: qe,
        title: ye,
        analyticsClick: Ye,
        padDefaultFocus: te,
        padKey: `pauseMenu-${Pe}`,
        touchPressOn: "pointerup",
        onClick: () => {
          me.h.openPage(Pe)
        },
        children: (0, tN.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, tN.jsx)(PN.b, {
            name: Ne
          }), le]
        })
      })
    }

    function BQ(ee) {
      let {
        icon: Pe,
        name: Ne,
        padKey: Me,
        className: qe,
        analyticsClick: ye,
        onClick: Ye,
        children: te
      } = ee;
      return (0, tN.jsxs)(eN.Z, {
        className: MM()("PauseMenuIconButton", qe),
        title: Ne,
        analyticsClick: ye,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Me,
        onClick: Ye,
        children: [(0, tN.jsx)(PN.b, {
          name: Pe
        }), Ne && (0, tN.jsx)("span", {
          className: "VisuallyHidden",
          children: Ne
        }), te && (0, tN.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: te
        })]
      })
    }

    function CQ(ee) {
      let {
        page: Pe,
        labelled: Ne = !1,
        ...Me
      } = ee;
      return Ne ? (0, tN.jsxs)(rQ, {
        page: Pe,
        icon: Me.icon,
        className: Me.className,
        title: Me.name,
        analyticsClick: Me.analyticsClick,
        children: [Me.name && (0, tN.jsx)("span", {
          className: "PauseMenuIconName",
          children: Me.name
        }), Me.children]
      }) : (0, tN.jsx)(BQ, {
        ...Me,
        padKey: `pauseMenu-${Pe}`,
        onClick: () => {
          me.h.openPage(Pe)
        }
      })
    }

    function fQ(ee) {
      let {
        show: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        gameState: Me
      } = (0, Le.m)(["gameState"]), qe = (0, TY.f)(), ye = wQ(), Ye = (0, TQ.r)().length > 0, Qe = !!(0, te.j)("canCustomiseChar"), xe = (0, TQ.q)(), Re = gQ(), he = (0, TQ.m)(), ue = "inGame" === Me, Xe = !ue || Qe, de = RQ && (0, tN.jsx)(CQ, {
        page: He.w,
        icon: "trophy",
        labelled: !ue,
        children: (0, tN.jsx)(RQ.Label, {
          nameClassName: ue ? "VisuallyHidden" : "PauseMenuIconName"
        })
      }), Ve = de && RQ && (0, tN.jsx)(RQ.Shown, {
        children: de
      });
      return (0, tN.jsxs)("div", {
        className: MM()("PauseMenuScroll", {
          PauseMenuHub: !ue
        }),
        style: Pe ? void 0 : {
          display: "none"
        },
        children: [!ue && (0, tN.jsx)(AQ, {}), (0, tN.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, tN.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, tN.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, tN.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, tN.jsx)(NN.b, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), ue && (0, tN.jsx)(jQ, {
                canInvite: Ye
              })]
            }), ue && (0, tN.jsx)(eN.m, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                me.h.close(), (0, lQ.w)(lQ.e)
              },
              children: (0, tN.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, tN.jsx)(PN.b, {
                  name: "play"
                }), Ne("general:resume")]
              })
            }), ye.shown && (0, tN.jsxs)(rQ, {
              page: He.k.COSMETIC_SHOP,
              icon: "store",
              Button: eN.K,
              children: [Ne("store:title"), (0, tN.jsx)(EQ, {
                badge: ye.badge
              })]
            }), (0, tN.jsx)(rQ, {
              page: He.k.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !ue,
              children: Ne("general:settings")
            }), ue && (0, tN.jsx)(LQ.d, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !ue && (0, tN.jsx)(vQ, {}), !ue && (0, tN.jsx)(JQ, {}), (0, tN.jsxs)("div", {
              className: MM()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !ue
              }),
              children: [!ue && Ve, ue && le.featureFlags.useSocialFeatures && (0, tN.jsx)(CQ, {
                page: He.k.SOCIAL,
                icon: "user-group",
                name: Ne("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, tN.jsx)(nQ.c, {})
              }), qe && (0, tN.jsx)(CQ, {
                page: He.k.SEASON_PASS,
                icon: "ticket-perforated",
                name: ue ? (0, sQ.G)(Ne, qe.seasonId) : Ne("seasonPass:title"),
                className: MM()({
                  PauseMenuChristmasButton: !ue && (0, zQ.b)().theme
                }),
                labelled: !ue
              }), ue && Ve, !ue && (0, tN.jsx)(pQ, {}), Re && (0, tN.jsx)(BQ, {
                icon: TQ.i.icon,
                name: Ne("general:lobby"),
                padKey: `pauseMenu-${He.k.LOBBY_LEADERBOARD}`,
                onClick: TQ.i.open
              }), ue && xe && (0, tN.jsx)(BQ, {
                icon: TQ.l.icon,
                name: Ne("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: TQ.l.open
              }), ue && he && (0, tN.jsx)(BQ, {
                icon: he.icon,
                name: Ne("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: he.open
              })]
            })]
          }), (0, tN.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [Pe && (0, tN.jsx)(FQ, {}), Xe && (0, tN.jsxs)(rQ, {
              page: He.k.CUSTOMISATION,
              icon: "shirt",
              children: [Ne("general:customize"), (0, tN.jsx)(GQ, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    Ne(4664);
    var IQ = Ne(5008),
      iQ = Ne(2077),
      OQ = Ne(4157),
      cQ = Ne(4697),
      aQ = Ne(1979),
      bQ = Ne(4848),
      ex = Ne(4706),
      Px = Ne(5063),
      Nx = Ne(3326),
      Mx = Ne(5238),
      qx = Ne(3319),
      yx = Ne(3149),
      Yx = Ne(38471);
    var tx = Ne(3237),
      lx = Ne(5229),
      sx = Ne(5246),
      Qx = Ne(5197),
      xx = Ne(2086),
      Rx = Ne(6615),
      Lx = Ne(6106),
      mx = Ne(5662);

    function hx(ee) {
      let {
        wearer: Pe
      } = ee;
      return (0, tN.jsx)(mx.d, {
        className: "HyperRankShowcase",
        wearer: Pe,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var ux = Ne(5172),
      Hx = Ne(3258);
    const Xx = Ne.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function dx() {
      (0, Hx.j)(Xx, {
        lowPriority: !1
      })
    }

    function Vx() {
      const {
        t: ee
      } = (0, se.D)(), [Pe, Ne] = (0, Me.useState)("starting"), qe = (0, Me.useRef)(null), ye = (0, pM.d)(), Ye = (0, Me.useRef)(null), te = (0, Me.useCallback)((() => {
        const ee = qe.current;
        null !== ee.error && ee.load();
        const Pe = ee.play();
        Ye.current = Pe, Pe.catch((ee => {
          (0, Rx.c)("Failed to play Super Rank video", ee), ye.current && Ye.current === Pe && Ne("failed")
        }))
      }), [ye]);
      return (0, Me.useEffect)((() => {
        const ee = qe.current;
        let Pe;

        function Ne() {
          clearTimeout(Pe), Pe = setTimeout(te, 3e3)
        }
        return te(), ee.addEventListener("ended", Ne), () => {
          clearTimeout(Pe), ee.removeEventListener("ended", Ne)
        }
      }), [te]), (0, tN.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, tN.jsx)("video", {
          ref: qe,
          src: `${yP.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Xx,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Pe,
          onPlaying: () => {
            Ne("playing")
          },
          onError: () => {
            Ne("failed")
          }
        }), ("failed" === Pe || "loading" === Pe) && (0, tN.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, tN.jsx)(eN.e, {
            ariaLabel: ee("general:play"),
            loading: "loading" === Pe,
            onClick: () => {
              Ne("loading"), te()
            },
            touchPressOn: "pointerup",
            children: (0, tN.jsx)(PN.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function Fx(ee) {
      let {
        tierId: Pe,
        wearer: Ne,
        onBack: Me,
        cta: qe,
        recipient: ye,
        afterCta: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), le = "hyper" === (0, SN.s)(Pe).look;
      return (0, tN.jsxs)("div", {
        className: MM()("StoreSuperRankDetail", {
          StoreHyperRankDetail: le
        }),
        children: [(0, tN.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, tN.jsx)(eN.d, {
            className: "StoreDetailBackButton",
            onClick: Me,
            padBack: !0,
            showPress: !0,
            children: te("general:back")
          }), (0, tN.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, tN.jsx)(SN.h, {
              tierId: Pe
            })
          }), ye]
        }), (0, tN.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [le && (0, tN.jsx)(hx, {
            wearer: Ne
          }), !le && (0, tN.jsx)(Vx, {}), (0, tN.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [le && (0, tN.jsx)(ux.c, {}), !le && (0, tN.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, tN.jsx)(Lx.c, {
                tierId: Pe
              })
            }), (0, tN.jsxs)("div", {
              className: "StoreTileActions",
              children: [qe, Ye]
            })]
          })]
        })]
      })
    }
    const Sx = (0, Me.createContext)(!1);
    var Zx = Ne(5023);

    function jx() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, tN.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, tN.jsxs)("li", {
          children: [(0, tN.jsx)(PN.b, {
            name: "check"
          }), (0, tN.jsx)(Qx.e, {
            text: ee("store:colourfulNames")
          })]
        }), (0, tN.jsxs)("li", {
          children: [(0, tN.jsx)(PN.b, {
            name: "check"
          }), ee("store:perkCapes")]
        }), (0, tN.jsxs)("li", {
          children: [(0, tN.jsx)(PN.b, {
            name: "check"
          }), ee("store:perkNoAdverts")]
        }), (0, tN.jsxs)("li", {
          children: [(0, tN.jsx)(PN.b, {
            name: "check"
          }), ee("store:perkFriends", {
            count: (0, KN.d)(["super"])
          })]
        })]
      })
    }

    function Kx(ee, Pe) {
      return 1 === Pe ? ee("store:oneDayLeft") : ee("store:daysLeft", {
        days: Pe
      })
    }

    function zx(ee) {
      let {
        daysLeft: Pe,
        totalDays: Ne,
        urgent: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), ye = Ne > 0 ? Math.min(1, Math.max(.03, Pe / Ne)) : 1;
      return (0, tN.jsxs)("div", {
        className: MM()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Me
        }),
        children: [(0, tN.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Kx(qe, Pe)
        }), (0, tN.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, tN.jsx)("i", {
            style: {
              width: 100 * ye + "%"
            }
          })
        })]
      })
    }

    function Wx(ee) {
      var Pe;
      let {
        state: Ne,
        urgent: qe,
        daysLeft: ye,
        totalDays: Ye,
        recipientHasSuperRank: te,
        busy: le,
        highlight: Qe,
        onOpen: xe,
        onAct: Re,
        onNeedRecipient: Le,
        wearer: me,
        live: he,
        portrait: ue,
        half: He = !1
      } = ee;
      const {
        t: Xe
      } = (0, se.D)(), de = Date.now(), Ve = (0, SN.z)(de), Fe = "hyper" === Ve.look, Se = Fe ? void 0 : dx, Ze = (0, Qx.m)(Ne), je = (0, SN.A)(de), {
        days: Ke
      } = je.product, ze = Xe("store:recipientHasSuperRank", {
        giftDays: Ke
      }), We = null === (Pe = bN("subscribed" === Ne)) || void 0 === Pe ? void 0 : Pe.text, ke = Fe && !Ze && "subscribed" !== Ne && "pending" !== Ne && (0, CN.subscriptionsSold)(), [De, Je] = (0, Me.useState)(!0), ve = (0, Me.useContext)(Sx), pe = (0, Me.useRef)(null);
      return (0, Zx.b)(pe), (0, tN.jsx)(yM.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: MM()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Ze,
          StoreSuperRankTileUrgent: "recharge" === Ne && qe,
          StoreSuperRankTileWithChip: te,
          StoreSuperRankTileGiftReady: "gift" === Ne,
          StoreHyperRankTile: Fe,
          StoreHyperRankTileHalf: He
        }),
        ...(0, Qx.j)(Xe(Ve.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Se,
        onFocus: Se,
        onClick: xe,
        children: (0, tN.jsxs)("div", {
          className: "StoreTileClip",
          children: [Fe && (0, tN.jsx)(mx.d, {
            className: "StoreHyperRankTileStage",
            wearer: me,
            active: he && !ve,
            turnable: !0
          }), !Fe && (0, tN.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${Ve.artUrl})`
            }
          }), Ze && (0, tN.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, tN.jsxs)("div", {
            className: "StoreTileContent",
            children: [te && (0, tN.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: ze,
              children: ze
            }), (0, tN.jsx)("div", {
              ref: pe,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, tN.jsx)(SN.h, {
                tierId: (0, ZN.k)(de).id
              })
            }), Ze && (0, tN.jsx)("div", {
              className: "StoreTilePitch",
              children: Xe("store:giftPitch", {
                days: Ke
              })
            }), "recharge" === Ne && (0, tN.jsx)(zx, {
              daysLeft: ye,
              totalDays: Ye,
              urgent: qe
            }), We && (0, tN.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, tN.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: We
              })
            }), Fe && (0, tN.jsx)(ux.g, {
              portrait: ue,
              summary: He
            }), !Fe && (0, tN.jsx)(jx, {}), (0, tN.jsxs)("div", {
              className: "StoreTileActions",
              children: [ke && (0, tN.jsx)(PM.c, {
                onOfferedChange: Je
              }), (0, xx.g)(je.product.tierId, de) && (0, tN.jsx)(Qx.g, {
                state: Ne,
                item: "superRank",
                price: je.price,
                busy: le,
                highlight: Qe,
                quiet: ke && De,
                onAct: Re,
                onNeedRecipient: Le
              }), "needsRecipient" === Ne && (0, tN.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Xe("store:pickRecipientFirst")
              }), "recharge" === Ne && qe && (0, tN.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === ye ? Xe("store:endsInOneDay") : Xe("store:endsInDays", {
                  days: ye
                })
              })]
            })]
          })]
        })
      })
    }
    var kx = Ne(2072),
      Dx = Ne(1387),
      Jx = Ne(1986),
      vx = Ne(2080),
      px = Ne(38992);

    function Ax(ee) {
      let {
        character: Pe,
        drawn: Ne,
        onDrawn: qe
      } = ee;
      const ye = (0, Me.useRef)(null);
      if ((0, Me.useContext)(Sx)) return null;
      const Ye = (0, px.d)(Pe);
      return (0, tN.jsx)("div", {
        className: MM()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Ne
        }),
        children: (0, tN.jsx)(hQ.d, {
          ref: ye,
          framing: "store",
          turntableFromYaw: Ne ? Ye.yaw : null,
          loadingCover: Ne,
          onReady: () => {
            var ee, Ne;
            null === (ee = ye.current) || void 0 === ee || ee.setOrbit(Ye), null === (Ne = ye.current) || void 0 === Ne || Ne.setAllCosmetics(vx.e[Pe].cosmetics)
          },
          onDrawn: qe
        })
      })
    }
    var nx = Ne(4976),
      Ux = Ne(4982),
      wx = Ne(4991),
      Ex = Ne(5129);
    const Tx = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      ox = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function gx(ee) {
      var Pe;
      let {
        tile: Ne,
        seasonPass: qe,
        canGoLive: ye,
        live: Ye,
        busy: te,
        highlight: le,
        onLiveStart: Qe,
        onLiveEnd: xe,
        onOpen: Re,
        onAct: Le,
        onNeedRecipient: me
      } = ee;
      const {
        t: he
      } = (0, se.D)(), {
        pack: ue,
        state: He
      } = Ne, Xe = iQ.d[ue], de = (0, iQ.e)(ue), Ve = (0, tx.o)(ue), Fe = bQ.h[Ve], Se = ox.has(Ve), {
        tier: Ze
      } = Xe, je = (0, wx.d)(ue), Ke = "legendary" === Ze || "mythic" === Ze || "ultra" === Ze, ze = (0, Me.useRef)(null);
      (0, Jx.e)(ze, "epic" === Ze || Ke || Se);
      const [We, ke] = (0, Me.useState)(!1);
      return !Ye && We && ke(!1), (0, tN.jsx)(yM.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: ze,
        className: MM()("StoreCharacterCard", Tx[Ze], {
          StoreCharacterCardOwned: "owned" === He || "recipientOwns" === He,
          StoreCharacterCardGift: (0, Qx.m)(He),
          StoreCharacterCardItem: void 0 === de
        }),
        onPointerMove: ee => {
          "mouse" !== ee.pointerType || 0 === ee.movementX && 0 === ee.movementY || !ye || Ye || void 0 === de || Qe()
        },
        onPointerLeave: xe,
        children: (0, tN.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, tN.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Fe && (0, tN.jsx)(Fe, {
              simple: !0
            })
          }), Ke && (0, tN.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, tN.jsxs)(mN.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, kx.f)({
              kind: "pack",
              pack: ue
            }, Date.now()),
            "data-store-item": ue,
            onClick: ee => {
              (0, Dx.d)(ee) && (ee.preventDefault(), Re())
            },
            children: [(0, tN.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, tN.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, tN.jsx)("div", {
                className: MM()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: We
                }),
                style: {
                  backgroundImage: `url(${(0,tx.v)(ue)})`
                }
              }), Ye && void 0 !== de && (0, tN.jsx)(Ax, {
                character: de,
                drawn: We,
                onDrawn: () => {
                  ke(!0)
                }
              })]
            }), (0, tN.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (Pe = Xe.displayName) && void 0 !== Pe ? Pe : ue
            }), (0, tN.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, tN.jsx)(nx.c, {
                tier: Ze
              }), je && (0, tN.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, tN.jsx)(PN.b, {
                  name: "film"
                }), he("packPerks:badgeAnimated")]
              }), null !== qe && (0, sQ.K)(qe, ue) && (0, tN.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: he("store:inBlockPass", {
                  emoji: qe.emoji
                })
              })]
            })]
          }), (0, tN.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Se && (0, tN.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, tN.jsx)(UQ, {})
          }), (0, tN.jsx)(Ux.c, {
            pack: ue,
            iconOnly: !0,
            className: MM()({
              PackAnimatedBadgeBelowOwned: "owned" === He
            })
          }), "owned" === He && (0, tN.jsx)("span", {
            className: "StoreCharacterOwned",
            title: he("general:owned"),
            "aria-label": he("general:owned"),
            children: (0, tN.jsx)(PN.b, {
              name: "check"
            })
          }), (0, tN.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, tN.jsx)(Qx.g, {
              state: He,
              item: ue,
              price: (0, OQ.h)(ue),
              busy: te,
              highlight: le,
              onAct: Le,
              onNeedRecipient: me
            })
          })]
        })
      })
    }

    function Gx(ee) {
      let {
        tiles: Pe,
        busy: Ne,
        highlightItem: qe,
        onOpen: ye,
        onAct: Ye,
        onNeedRecipient: te,
        livePack: le,
        setLivePack: se
      } = ee;
      const [Qe] = (0, Me.useState)(yx.k), xe = (0, Ex.c)();
      return (0, tN.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Pe.map((ee => (0, tN.jsx)(gx, {
          tile: ee,
          seasonPass: xe,
          canGoLive: !Qe,
          live: le === ee.pack,
          busy: Ne,
          highlight: qe === ee.pack,
          onLiveStart: () => {
            se(ee.pack)
          },
          onLiveEnd: () => {
            se((Pe => Pe === ee.pack ? null : Pe))
          },
          onOpen: () => {
            ye(ee.pack)
          },
          onAct: () => {
            Ye(ee.pack)
          },
          onNeedRecipient: te
        }, ee.pack)))
      })
    }
    const rx = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Bx = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Cx = Ne(827);
    const fx = new URLSearchParams(window.location.search).has("storeFeatured"),
      Ix = fx || "featured" === Cx.e.store_featured_v1;
    var ix = Ne(7266),
      Ox = Ne(10085);
    const cx = (0, Me.memo)((function(ee) {
      let {
        offer: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        data: Me,
        failed: qe
      } = (0, xM.h)(), ye = null !== Me || qe, Ye = null !== Me && Me.ownedCores > 0, te = Ye ? eN.i : eN.m;
      return (0, tN.jsx)(yM.e, {
        level: 3,
        size: "medium",
        surface: "content",
        className: "StoreTile StoreMemberCoresTile",
        "data-store-item": "memberCores",
        children: (0, tN.jsxs)("div", {
          className: "StoreTileContent StoreMemberCoresContent",
          children: [(0, tN.jsxs)("div", {
            className: "StoreMemberCoresHead",
            children: [(0, tN.jsx)("div", {
              className: "StoreTilePitch StoreMemberCoresPitch",
              children: Ne("memberCores:storePitch")
            }), (0, tN.jsx)("div", {
              className: MM()("StoreTileActions", {
                StoreMemberCoresUnsettled: !ye
              }),
              children: (0, tN.jsx)("div", {
                className: "StoreCta",
                children: (0, tN.jsx)(te, {
                  to: mM.f,
                  analyticsClick: {
                    id: "store.member_cores",
                    value: Ye ? "mine" : "get"
                  },
                  onClick: me.d,
                  children: (0, tN.jsxs)("span", {
                    className: "StoreCtaLabel",
                    children: [Ye && Ne("memberCores:title"), !Ye && (0, tN.jsxs)(tN.Fragment, {
                      children: [(0, tN.jsx)(HM.c, {}), " ", Ne("memberCores:fromMonthly", {
                        price: (0, uM.g)(Pe.smallestPlan)
                      })]
                    })]
                  })
                })
              })
            })]
          }), (0, tN.jsx)(Ox.c, {
            games: Pe.games,
            layout: "card",
            analyticsValue: "game",
            onClick: me.d
          })]
        })
      })
    }));
    var ax = Ne(39005),
      bx = Ne(4189),
      eR = Ne(39007),
      PR = Ne(4162),
      NR = Ne(4177);

    function MR() {
      (0, NR.k)(), jM()
    }

    function qR() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, tN.jsxs)(yM.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, tN.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, tN.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: eR.d,
            alt: "",
            draggable: !1
          }), (0, tN.jsx)(PN.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, tN.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: ee("giftCard:subline")
        }), (0, tN.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, tN.jsxs)(eN.m, {
            className: "GiftCardStoreTileBuy",
            onClick: PR.d,
            ariaLabel: ee("giftCard:storeTileBuyLabel"),
            children: [ee("general:buy"), " ", (0, tN.jsx)(PN.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, tN.jsx)(eN.Z, {
            className: "GiftCardStoreTileRedeem",
            onClick: MR,
            children: ee("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function yR() {
      const {
        t: ee
      } = (0, se.D)(), Pe = (0, XM.i)();
      return null === Pe ? null : (0, tN.jsxs)(tN.Fragment, {
        children: [(0, tN.jsx)(ax.b, {
          title: ee("memberCores:planName")
        }), (0, tN.jsx)(cx, {
          offer: Pe
        })]
      })
    }

    function YR(ee) {
      let {
        mountAtOnce: Pe,
        children: Ne
      } = ee;
      const qe = (0, Me.useRef)(null),
        [ye, Ye] = (0, Me.useState)(Pe),
        te = (0, ix.b)();
      return (0, Me.useLayoutEffect)((() => {
        const ee = qe.current;
        ee && ee.getBoundingClientRect().top < ee.parentElement.getBoundingClientRect().bottom && Ye(!0)
      }), []), ye || te ? (0, tN.jsx)(tN.Fragment, {
        children: Ne
      }) : (0, tN.jsx)("div", {
        ref: qe
      })
    }

    function tR(ee) {
      const [Pe, Ne] = (0, Me.useState)(null), [qe, ye] = (0, Me.useState)(ee.hidden);
      return qe !== ee.hidden && (ye(ee.hidden), ee.hidden || Ne(null)), (0, tN.jsx)(Sx.Provider, {
        value: ee.hidden,
        children: (0, tN.jsx)(lR, {
          ...ee,
          livePack: Pe,
          setLivePack: Ne
        })
      })
    }
    const lR = (0, Me.memo)(sR, ((ee, Pe) => Pe.hidden));

    function sR(ee) {
      let {
        layout: Pe,
        livePack: Ne,
        setLivePack: qe,
        mountAtOnce: ye,
        bundleGift: Ye,
        superRankTotalDays: te,
        busy: le,
        highlightItem: Qe,
        onOpen: xe,
        onAct: Re,
        onNeedRecipient: Le,
        dailyDropTile: me,
        dealBanner: he,
        rankWearer: ue,
        portrait: He,
        memberCoresShown: Xe
      } = ee;
      const {
        t: de
      } = (0, se.D)(), Ve = (0, bx.p)(), Fe = Pe.packs.filter((ee => void 0 === (0, iQ.e)(ee.pack) && !(0, iQ.g)(ee.pack))), Se = Pe.packs.filter((ee => void 0 !== (0, iQ.e)(ee.pack))), Ze = Pe.packs.filter((ee => (0, iQ.g)(ee.pack))), {
        featured: je,
        rest: Ke
      } = Ix ? function(ee, Pe) {
        const Ne = new Map(ee.map((ee => [ee.pack, ee]))),
          Me = ee => ee.flatMap((ee => {
            const Pe = Ne.get(ee);
            return Pe ? [Pe] : []
          })),
          qe = Me(rx),
          ye = Pe ? qe.slice(0, qe.length - qe.length % 2) : qe,
          Ye = new Set([...rx, ...Bx]),
          te = ee.filter((ee => !Ye.has(ee.pack)));
        return {
          featured: ye,
          rest: [...qe.slice(ye.length), ...Me(Bx), ...te]
        }
      }(Se, He) : {
        featured: [],
        rest: Se
      }, ze = je.length > 0, We = ze && null !== Pe.superRank && "hyper" === (0, SN.z)(Date.now()).look;
      (0, Me.useEffect)((() => {
        !fx && (0, Cx.j)("store_featured_v1") && (0, Cx.m)("store_featured_v1")
      }), []);
      const ke = null === Ne,
        De = null !== Pe.superRank && (0, tN.jsx)(Wx, {
          state: Pe.superRank.state,
          urgent: Pe.superRank.urgent,
          daysLeft: Pe.superRankDaysLeft,
          totalDays: te,
          recipientHasSuperRank: Pe.recipientHasSuperRank,
          wearer: ue,
          live: ke,
          portrait: He,
          half: We,
          busy: le,
          highlight: "superRank" === Qe,
          onOpen: () => {
            xe("superRank")
          },
          onAct: () => {
            Re("superRank")
          },
          onNeedRecipient: Le
        });
      return (0, tN.jsxs)(tN.Fragment, {
        children: [(0, tN.jsx)(uM.c, {
          className: "StoreSuperGems",
          gift: Ye,
          highlightSku: Qe,
          leadingTile: me,
          afterLeadingTile: he
        }), De && !We && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(ax.b, {
            title: de("store:rank")
          }), De]
        }), ze && (0, tN.jsxs)(tN.Fragment, {
          children: [(0, tN.jsx)(ax.b, {
            title: de("store:featured")
          }), (0, tN.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, tN.jsxs)("div", {
              className: MM()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: We
              }),
              style: {
                "--featuredCount": je.length
              },
              children: [We && De, (0, tN.jsx)(Gx, {
                tiles: je,
                busy: le,
                highlightItem: Qe,
                onOpen: xe,
                onAct: Re,
                onNeedRecipient: Le,
                livePack: Ne,
                setLivePack: qe
              })]
            })
          })]
        }), (0, tN.jsxs)(YR, {
          mountAtOnce: ye,
          children: [Fe.length > 0 && (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)(ax.b, {
              title: de("store:bundles")
            }), (0, tN.jsx)("div", {
              className: "StorePackGrid",
              children: Fe.map((ee => (0, tN.jsx)(Qx.b, {
                pack: ee.pack,
                state: ee.state,
                busy: le,
                onOpen: () => {
                  xe(ee.pack)
                },
                onAct: () => {
                  Re(ee.pack)
                },
                onNeedRecipient: Le
              }, ee.pack)))
            })]
          }), (0, tN.jsxs)(YR, {
            mountAtOnce: ye,
            children: [Xe && (0, tN.jsx)(yR, {}), (0, tN.jsx)(ax.b, {
              title: de("store:characters")
            }), (0, tN.jsx)(Gx, {
              tiles: Ke,
              busy: le,
              highlightItem: Qe,
              onOpen: xe,
              onAct: Re,
              onNeedRecipient: Le,
              livePack: Ne,
              setLivePack: qe
            }), Ze.length > 0 && (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)(ax.b, {
                title: de("store:premiumItems")
              }), (0, tN.jsx)(Gx, {
                tiles: Ze,
                busy: le,
                highlightItem: Qe,
                onOpen: xe,
                onAct: Re,
                onNeedRecipient: Le,
                livePack: Ne,
                setLivePack: qe
              })]
            }), Ve && (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)(ax.b, {
                title: de("giftCard:storeTileTitle")
              }), (0, tN.jsx)(qR, {})]
            })]
          })]
        })]
      })
    }
    var QR = Ne(38367),
      xR = Ne(4169);

    function RR(ee) {
      let {
        giftName: Pe,
        onChooseRecipient: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return Pe ? (0, tN.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Me("store:giftFor", {
          name: Pe
        }),
        children: [Nx.d, " ", Me("store:giftFor", {
          name: Pe
        })]
      }) : (0, tN.jsxs)("div", {
        ...(0, eN.jb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Ne,
        children: [Nx.d, " ", Me("store:chooseRecipient")]
      })
    }

    function LR(ee) {
      return (0, ZN.d)(Date.now()) ? (0, tN.jsx)(hR, {
        ...ee
      }) : (0, tN.jsx)(mR, {
        ...ee
      })
    }

    function mR(ee) {
      let {
        state: Pe,
        wearer: Ne,
        mode: Me,
        giftName: qe,
        busy: ye,
        highlight: Ye,
        purchaseError: te,
        onBack: le,
        onChooseRecipient: Qe,
        onAct: xe
      } = ee;
      const {
        t: Re
      } = (0, se.D)(), Le = bN("gift" !== Me);
      return (0, tN.jsx)(Fx, {
        tierId: FN.q.id,
        wearer: Ne,
        onBack: le,
        recipient: "gift" === Me && (0, tN.jsx)(RR, {
          giftName: qe,
          onChooseRecipient: Qe
        }),
        cta: (0, tN.jsx)(Qx.g, {
          state: Pe,
          item: "superRank",
          price: (0, SN.A)(Date.now()).price,
          busy: ye,
          highlight: Ye,
          onAct: xe,
          onNeedRecipient: Qe
        }),
        afterCta: (0, tN.jsxs)(tN.Fragment, {
          children: [Le && (0, tN.jsx)("span", {
            className: "StoreTileNote",
            children: Le.text
          }), (null === Le || void 0 === Le ? void 0 : Le.manageUrl) && (0, tN.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Le.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ee => {
              (0, xR.d)(ee, Le.manageUrl)
            },
            children: Re("payments:manageSubscription")
          }), te && (0, tN.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Re(te)
          })]
        })
      })
    }

    function hR(ee) {
      let {
        state: Pe,
        daysLeft: Ne,
        wearer: qe,
        mode: ye,
        giftName: Ye,
        busy: te,
        highlight: le,
        purchaseError: Qe,
        onBack: xe,
        onChooseRecipient: Re,
        onAct: Le
      } = ee;
      const {
        t: me
      } = (0, se.D)(), he = Date.now(), ue = "gift" !== ye, He = ue && "subscribed" === Pe, Xe = ue && !He && "pending" !== Pe && (0, CN.subscriptionsSold)(), [de, Ve] = (0, Me.useState)(!0);
      return (0, tN.jsx)(Fx, {
        tierId: FN.g.id,
        wearer: qe,
        onBack: xe,
        recipient: !ue && (0, tN.jsx)(RR, {
          giftName: Ye,
          onChooseRecipient: Re
        }),
        cta: (0, tN.jsxs)(tN.Fragment, {
          children: ["recharge" === Pe && Ne > 0 && (0, tN.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Kx(me, Ne)
          }), Xe && (0, tN.jsx)(PM.c, {
            onOfferedChange: Ve,
            prefetch: !0
          }), ue && (0, tN.jsx)(GN, {}), !He && (0, xx.g)(FN.g.id, he) && (0, tN.jsx)(Qx.g, {
            state: Pe,
            item: "superRank",
            price: (0, SN.A)(he).price,
            busy: te,
            highlight: le,
            quiet: Xe && de,
            onAct: Le,
            onNeedRecipient: Re
          })]
        }),
        afterCta: Qe && (0, tN.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: me(Qe)
        })
      })
    }
    var uR = Ne(4864);
    var HR = Ne(4581);

    function XR(ee) {
      let {
        state: Pe,
        view: Ne,
        claiming: qe,
        onOpen: ye
      } = ee;
      const {
        t: Ye
      } = (0, se.D)(), te = (0, Me.useRef)(null), le = "ready" === Ne.kind;
      return (0, Jx.e)(te, le), (0, tN.jsxs)(yM.e, {
        level: 3,
        ref: te,
        className: MM()("DailyDropTile", {
          DailyDropTileReady: le
        }),
        children: [le && (0, tN.jsx)(Nt.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, tN.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Ye("dailyDrop:name")
        }), (0, tN.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, tN.jsx)(HR.e, {
            className: "DailyDropTileBlock"
          }), (0, tN.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, tN.jsx)("span", {
              children: Ye("dailyDrop:basicItems")
            }), " ", (0, tN.jsx)("span", {
              children: Ye("dailyDrop:collected", {
                count: Pe.collected.length,
                total: Pe.total
              })
            })]
          })]
        }), "ready" === Ne.kind && (0, tN.jsx)(eN.m, {
          className: "DailyDropTileOpen",
          onClick: ye,
          loading: qe,
          children: Ye("dailyDrop:open")
        }), "waiting" === Ne.kind && (0, tN.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Ye("dailyDrop:nextIn", {
            count: Ne.hours
          })
        })]
      })
    }
    var dR = Ne(3302);
    const VR = Math.PI / 180;

    function FR(ee) {
      return ee / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function SR(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Me = (ee / (2 * Math.PI / Ne) % Ne + Ne) % Ne;
      let qe = null,
        ye = 1 / 0;
      for (let Ye = 0; Ye < Ne; Ye++) {
        if (!Pe[Ye]) continue;
        const ee = Math.abs(Ye - Me),
          te = Math.min(ee, Ne - ee);
        te < ye && (qe = Ye, ye = te)
      }
      return qe
    }

    function ZR(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Me = SR(ee, Pe, Ne);
      if (null === Me) return ee;
      const qe = FR(Me, Ne) - ee;
      return ee + qe - 2 * Math.PI * Math.round(qe / (2 * Math.PI))
    }
    const jR = 32;

    function KR(ee) {
      if (0 === ee.width || 0 === ee.height) return !0;
      const Pe = document.createElement("canvas");
      Pe.width = jR, Pe.height = jR;
      const Ne = Pe.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Ne) return !0;
      Ne.drawImage(ee, 0, 0, jR, jR);
      const {
        data: Me
      } = Ne.getImageData(0, 0, jR, jR);
      for (let qe = 3; qe < Me.length; qe += 4)
        if (Me[qe] > 0) return !1;
      return !0
    }

    function zR(ee) {
      ee.width = 0, ee.height = 0
    }

    function WR() {
      return "hidden" === document.visibilityState
    }
    async function kR(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (WR() ? new Promise((ee => {
          const Pe = () => {
            WR() || (document.removeEventListener("visibilitychange", Pe), ee())
          };
          document.addEventListener("visibilitychange", Pe)
        })) : Promise.resolve());
        const Ne = Math.min(Pe(), 1e3);
        if (Ne <= 0) return null;
        const Me = await ee.captureFrame(Ne);
        if (null !== Me || !WR()) return null !== Me && KR(Me) ? (zR(Me), null) : Me
      }
    }
    async function DR(ee, Pe) {
      const Ne = performance.now();
      let Me = 0,
        qe = WR() ? Ne : null;
      const ye = () => {
          WR() ? qe ??= performance.now() : null !== qe && (Me += performance.now() - qe, qe = null)
        },
        Ye = () => {
          const ee = performance.now();
          return 3e3 - (ee - Ne - Me - (null === qe ? 0 : ee - qe))
        };
      document.addEventListener("visibilitychange", ye);
      try {
        let Ne = await kR(ee);
        for (; null === Ne && Pe() && Ye() > 0;) Ne = await kR(ee, Ye);
        return Ne
      } finally {
        document.removeEventListener("visibilitychange", ye)
      }
    }

    function JR(ee) {
      let {
        cosmetics: Pe
      } = ee;
      return (0, tN.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, tN.jsx)(HQ.e, {
          cosmetics: Pe
        })
      })
    }

    function vR(ee) {
      let {
        worn: Pe,
        KN: Ne,
        zN: qe,
        prompting: ye,
        className: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), le = (0, Me.useRef)(null), [Qe, xe] = (0, Me.useState)(null), [Re, Le] = (0, Me.useState)(!1), me = (0, Me.useMemo)((() => ({
        ...Pe,
        [Ne]: qe
      })), [Pe, Ne, qe]), he = (0, Me.useRef)([]), ue = (0, Me.useRef)(null), He = (0, Me.useRef)(0), Xe = (0, Me.useRef)(null), de = (0, Me.useRef)(!0), Ve = (0, Me.useCallback)((() => {
        const ee = ue.current,
          Pe = he.current,
          Ne = SR(He.current, Pe),
          Me = null === Ne ? null : Pe[Ne],
          qe = null === ee || void 0 === ee ? void 0 : ee.getContext("2d");
        ee && Me && qe && (ee.width === Me.width && ee.height === Me.height || (ee.width = Me.width, ee.height = Me.height), qe.clearRect(0, 0, ee.width, ee.height), qe.drawImage(Me, 0, 0))
      }), []);
      async function Fe(ee, Pe) {
        const Ne = performance.now(),
          Me = () => le.current === ee;
        let qe = 0;
        for (const ye of function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Pe = [],
              Ne = new Set;
            for (let Me = ee / 2; Me >= 1 && Number.isInteger(Me); Me /= 2)
              for (let qe = 0; qe < ee; qe += Me) Ne.has(qe) || (Ne.add(qe), Pe.push(qe));
            for (let Me = 0; Me < ee; Me++) Ne.has(Me) || Pe.push(Me);
            return Pe
          }()) {
          if (!Me()) break;
          ee.turnCamera(FR(ye));
          const Ne = 0 === ye ? await DR(Pe, Me) : await kR(Pe);
          if (!Me()) {
            null !== Ne && zR(Ne);
            break
          }
          if (null !== Ne) he.current[ye] = Ne, qe++, 0 === ye && xe("stills");
          else if (0 === ye) break
        }
        qe > 0 && console.info(`Lucky Skin Block's Before: ${qe} stills in ${Math.round(performance.now()-Ne)} ms`)
      }

      function Se(ee) {
        var Pe, Ne;
        (null === (Pe = Xe.current) || void 0 === Pe ? void 0 : Pe.pointerId) === ee.pointerId && (Xe.current = null, de.current || (He.current = ZR(He.current, he.current), Ve(), null === (Ne = le.current) || void 0 === Ne || Ne.turnCamera(He.current)))
      }(0, Me.useEffect)((() => {
        "stills" === Qe && Ve()
      }), [Qe, Ve]), (0, Me.useEffect)((() => () => {
        for (const ee of he.current) ee && zR(ee);
        he.current = []
      }), []);
      const Ze = ye,
        je = Ze ? {
          onPointerDown: ee => {
            null === Xe.current && (ee.currentTarget.setPointerCapture(ee.pointerId), Xe.current = {
              pointerId: ee.pointerId,
              startX: ee.clientX,
              startTurn: He.current
            })
          },
          onPointerMove: ee => {
            const Pe = Xe.current;
            var Ne;
            null !== Pe && Pe.pointerId === ee.pointerId && (He.current = Pe.startTurn - (ee.clientX - Pe.startX) * VR, Ve(), de.current || null === (Ne = le.current) || void 0 === Ne || Ne.turnCamera(He.current))
          },
          onPointerUp: Se,
          onPointerCancel: Se
        } : {};
      return (0, tN.jsxs)("div", {
        className: MM()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Ze
        }, Ye),
        children: [(0, tN.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, tN.jsxs)(yM.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...je,
            children: ["stills" === Qe && (0, tN.jsx)("canvas", {
              ref: ue,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Qe && (0, tN.jsx)(JR, {
              cosmetics: Pe
            }), null === Qe && (0, tN.jsx)(nY.c, {
              outfit: Pe
            })]
          }), (0, tN.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: te("dailyDrop:before")
          })]
        }), (0, tN.jsx)(PN.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, tN.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, tN.jsxs)(yM.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, tN.jsx)("div", {
              className: MM()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Re
              }),
              children: (0, tN.jsx)(hQ.d, {
                ref: le,
                loadingCover: !1,
                onReady: () => {
                  var ee, Ne;
                  null === (ee = le.current) || void 0 === ee || ee.resetCamera(), null === (Ne = le.current) || void 0 === Ne || Ne.setAllCosmetics(Pe)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const ee = le.current;
                      if (!ee) return;
                      const Pe = ee.getDevTools();
                      try {
                        Pe && await Fe(ee, Pe)
                      } catch (ye) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", ye)
                      } finally {
                        de.current = !1
                      }
                      if (le.current !== ee) return;
                      he.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, hq.n)("daily_drop.before_head", "no_front_still"), xe("head")), null === Xe.current && (He.current = ZR(He.current, he.current)), ee.turnCamera(He.current), Ve(), ee.updateCosmetic(Ne, qe);
                      const Me = new Promise((ee => {
                        setTimeout(ee, 1e4)
                      }));
                      await Promise.race([ee.ensureReadyForCapture(Ne), Me]).catch((ee => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ee)
                      })), le.current === ee && Le(!0)
                    }()
                  }))
                }
              })
            }), !Re && (0, tN.jsx)(nY.c, {
              outfit: me
            }), (0, tN.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...je
            })]
          }), (0, tN.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: te("dailyDrop:after")
          })]
        })]
      })
    }
    const pR = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      AR = {
        opening: 900,
        shrinking: 700
      };

    function nR(ee) {
      let {
        drop: Pe,
        onClose: Ne
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), {
        userContext: Ye
      } = (0, ye.d)(), {
        state: te,
        view: le
      } = (0, hq.q)(), [Qe, xe] = (0, Me.useState)("closed"), [Re] = (0, Me.useState)((() => ({
        ...Ye.getPlayerCosmetics()
      }))), [he] = (0, Me.useState)((() => (0, hq.f)(Pe, Re))), [ue, Xe] = (0, Me.useState)(!1), [de, Ve] = (0, Me.useState)(!1), [Fe] = (0, Me.useState)((() => null === te ? Promise.resolve(null) : dq(te))), [Se, Ze] = (0, Me.useState)(null), Ke = (0, pM.d)(), {
        gameState: ze
      } = (0, Le.m)(["gameState"]);
      async function We() {
        const ee = await Fe;
        Ke.current && (null === ee ? (Ne(), async function(ee) {
          let Pe = null;
          try {
            const Ne = await Xq();
            null === ee || ee.remindersOn || null !== je.k.getItem(Ne) || (Pe = Ne)
          } catch (Me) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Me)
          }
          if (null === Pe) return void await (0, uq.l)("dailyDrop");
          const Ne = Pe;
          await (0, uq.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              je.k.setItem(Ne, !0), Fq(null)
            }
          })
        }(te)) : ((0, uq.f)(), Ze(ee), xe("remind")))
      }

      function ke(ee) {
        null !== Se && function(ee, Pe) {
          je.k.setItem(ee.askedKey, !0), (0, Rq.j)(), (0, hq.n)("daily_drop.remind", Pe ? "yes" : "no"), Pe && Fq(ee.requester)
        }(Se, ee), Ne()
      }(0, Me.useEffect)((() => {
        (0, hq.n)("daily_drop.reveal_step", Qe)
      }), [Qe]), (0, Me.useEffect)((() => {
        const ee = AR[Qe];
        if (void 0 === ee) return;
        const Pe = setTimeout((() => {
          xe(pR[Qe])
        }), ee);
        return () => {
          clearTimeout(Pe)
        }
      }), [Qe]);
      const De = qe(`dailyDrop:kind_${he.KN}`),
        Je = te && qe("dailyDrop:collected", {
          count: te.collected.length,
          total: te.total
        }),
        ve = "revealed" === Qe || "shrinking" === Qe,
        pe = "equip" !== Qe && "remind" !== Qe;
      return (0, tN.jsx)(CY.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === Qe ? () => {
          ke(!1)
        } : Ne,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, tN.jsxs)(yM.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: MM()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Qe,
            DailyDropRevealShrinking: "shrinking" === Qe,
            DailyDropRevealFiguresShown: "shrinking" === Qe || "equip" === Qe || "remind" === Qe
          }),
          children: [(0, tN.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, tN.jsx)(vR, {
              className: "DailyDropRevealStageFigures",
              worn: Re,
              KN: he.KN,
              zN: he.zN,
              prompting: !pe
            }), ("closed" === Qe || "opening" === Qe) && (0, tN.jsx)(HR.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === Qe
            }), ve && (0, tN.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, tN.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,dR.j)(he.KN,he.zN).previewTex}.png`,
                alt: De,
                draggable: !1
              })
            })]
          }), pe && (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, tN.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: ve ? De : qe("dailyDrop:name")
              }), "closed" === Qe && (0, tN.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: qe("dailyDrop:tapToOpen")
              }), "revealed" === Qe && (0, tN.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: qe("dailyDrop:tapToContinue")
              })]
            }), (0, tN.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": qe("closed" === Qe ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                xe(pR[Qe])
              }
            })]
          }), "equip" === Qe && (0, tN.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, tN.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: De
            }), (0, tN.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: qe("dailyDrop:equipQuestion")
            }), (0, tN.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, tN.jsx)(eN.e, {
                className: "DailyDropRevealButton",
                disabled: ue,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, hq.n)("daily_drop.not_now", Pe), We()
                },
                children: qe("dailyDrop:notNow")
              }), (0, tN.jsx)(eN.e, {
                className: "DailyDropRevealButton",
                loading: ue,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, hq.n)("daily_drop.equip", Pe), Xe(!0), Ve(!1);
                    try {
                      await (0, hq.e)(Ye, he.KN, he.zN)
                    } catch (ee) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ee), Xe(!1), void Ve(!0)
                    }
                    await We()
                  }()
                },
                children: qe("dailyDrop:equip")
              })]
            }), de && (0, tN.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: qe("dailyDrop:equipFailed")
            }), !(0, Le.h)(ze) && (0, tN.jsxs)(FM.d, {
              disabled: ue,
              onClick: () => {
                var ee;
                (0, hq.n)("daily_drop.customise", Pe), ee = he.KN, vq.l.Dx(gY, ee), me.h.openPage(He.k.CUSTOMISATION), Ne()
              },
              children: [qe("dailyDrop:customise"), " ", (0, tN.jsx)(PN.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Je && (0, tN.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Je, "waiting" === (null === le || void 0 === le ? void 0 : le.kind) && ` \xb7 ${qe("dailyDrop:nextInInline",{count:le.hours})}`]
            })]
          }), "remind" === Qe && (0, tN.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, tN.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: qe("dailyDrop:remindTitle")
            }), (0, tN.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: qe("dailyDrop:remindSubtitle")
            }), (0, tN.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, tN.jsx)(eN.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ke(!1)
                },
                children: qe("dailyDrop:remindNo")
              }), (0, tN.jsx)(eN.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ke(!0)
                },
                children: qe("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function UR() {
      return (0, nN.d)(vP.I, null !== mP.appBridge.appHello && null === (0, CN.appHelloStore)())
    }

    function wR() {
      const {
        t: ee
      } = (0, se.D)();
      return UR() ? (0, tN.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ee("dailyDrop:updateAppToBuy")
      }) : null
    }

    function ER(ee, Pe) {
      const {
        t: Ne
      } = (0, se.D)(), qe = function(ee, Pe) {
        const {
          state: Ne,
          view: qe
        } = (0, hq.q)(), [ye, Ye] = (0, Me.useState)(!1), [te, le] = (0, Me.useState)(!1), [se, Qe] = (0, Me.useState)(null), xe = (0, Me.useRef)(null), Re = (0, Me.useRef)(!1), Le = Pe && "ready" === (null === qe || void 0 === qe ? void 0 : qe.kind);
        (0, Me.useEffect)((() => {
          ee ? Le && !Re.current && (Re.current = !0, (0, hq.n)("daily_drop.shown", "tile")) : Re.current = !1
        }), [ee, Le]), (0, Me.useEffect)((() => {
          ee || (de(), le(!1))
        }), [ee]);
        const he = ee && null === se && !(0, hq.k)(qe);
        (0, Me.useEffect)((() => {
          he && me.h.openPage(He.k.CUSTOMISATION)
        }), [he]);
        const ue = (0, Me.useRef)(!1),
          Xe = (0, Me.useRef)(ee);

        function de() {
          null !== xe.current && (xe.current = null, Qe(null))
        }
        return Xe.current = ee, {
          state: Ne,
          view: qe,
          claiming: ye,
          claimFailed: te,
          reveal: se,
          open: async function() {
            if (!ue.current) {
              ue.current = !0, Ye(!0), le(!1);
              try {
                const {
                  state: ee,
                  drop: Pe
                } = await (0, hq.b)();
                if (null === ee || null === Pe) return;
                if (!Xe.current) return;
                (0, hq.n)("daily_drop.open", Pe), xe.current = {
                  state: ee,
                  drop: Pe
                }, Qe(xe.current)
              } catch (ee) {
                console.error("Failed to claim the Lucky Skin Block", ee), Xe.current && le(!0)
              } finally {
                ue.current = !1, Ye(!1)
              }
            }
          },
          closeReveal: de
        }
      }(ee, Pe);
      return {
        shown: (0, hq.k)(qe.view) || null !== qe.reveal,
        tile: qe.state && qe.view && (0, tN.jsx)(XR, {
          state: qe.state,
          view: qe.view,
          claiming: qe.claiming,
          onOpen: qe.open
        }),
        claimFailed: qe.claimFailed && (0, tN.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ne("dailyDrop:claimFailed")
        }),
        reveal: qe.reveal && (0, tN.jsx)(nR, {
          drop: qe.reveal.drop,
          onClose: qe.closeReveal
        })
      }
    }

    function TR(ee) {
      let {
        show: Pe
      } = ee;
      const Ne = ER(Pe, Pe);
      return (0, rN.D)(Pe && Ne.shown, (0, rN.G)(), (ee => {
        (0, hq.n)("daily_drop.store_only_open", ee)
      })), Pe && Ne.shown ? (0, tN.jsx)(bP.b, {
        className: "Store",
        children: (0, tN.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Ne.claimFailed, Ne.tile && (0, tN.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Ne.tile, (0, tN.jsx)(wR, {})]
          }), Ne.reveal]
        })
      }) : null
    }
    var oR = Ne(2143),
      gR = Ne(5433),
      GR = Ne(6840),
      rR = Ne(1658),
      BR = Ne(38462);

    function CR(ee) {
      let {
        close: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), [qe, ye] = (0, Me.useState)(!1), Ye = (te = window.location.origin, le = Ne("giftCard:heading"), {
        link: `${te}${oR.d}`,
        text: le
      });
      var te, le;
      return (0, tN.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, tN.jsx)(rR.b, {
          children: Ne("giftCardExitPrompt:title")
        }), (0, tN.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Ne("giftCardExitPrompt:text")
        }), (0, tN.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, tN.jsxs)(eN.m, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, PR.d)(), Pe()
            },
            children: [Ne("giftCardExitPrompt:view"), " ", (0, tN.jsx)(PN.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, tN.jsx)(gR.d, {
            getLink: () => Ye.link,
            shareText: Ye.text,
            label: ee => ee ? (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)(PN.b, {
                name: "up-from-bracket"
              }), " ", Ne("giftCardExitPrompt:share")]
            }) : (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)(PN.b, {
                name: "copy"
              }), " ", Ne("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, tN.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, tN.jsx)(GR.e, {
            checked: qe,
            onChange: ee => {
              var Pe;
              Pe = ee.target.checked, ye(Pe), (0, NR.r)(Pe)
            }
          }), Ne("giftCardExitPrompt:neverAgain")]
        }), (0, tN.jsx)(eN.R, {
          className: "GiftCardExitPromptCancel",
          onClick: Pe,
          children: Ne("general:cancel")
        })]
      })
    }

    function fR(ee) {
      const Pe = (0, bx.p)(),
        Ne = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        const Me = (0, BR.l)();
        if (ee) return void(Ne.current = (0, NR.g)());
        const qe = Ne.current;
        if (null === qe) return;
        Ne.current = null;
        const ye = () => {
            var ee, Pe;
            return !Me && "pause" === (null !== (ee = null === (Pe = (0, he.L)(Le.d.get("menuStack"))) || void 0 === Pe ? void 0 : Pe.kind) && void 0 !== ee ? ee : "pause")
          },
          Ye = () => (0, Le.h)(Le.d.get("gameState")),
          te = (0, NR.v)(Date.now());
        (0, NR.d)({
          giftCardsInStore: Pe,
          menuClosed: ye(),
          inGame: Ye(),
          idleVisit: (0, NR.w)(qe) && "giftCardRedeem" !== (0, rN.j)(),
          ...(0, NR.n)(),
          today: te
        }) && (0, BR.d)((() => {
          ye() && !Ye() && (0, NR.n)().lastShownDay !== te && ((0, NR.u)(te), WN.NotificationProvider.showCustomPopup({
            body: ee => (0, tN.jsx)(CR, {
              close: ee
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [ee])
    }
    var IR = Ne(4590),
      iR = Ne(5044),
      OR = Ne(39034),
      cR = Ne(39045);

    function aR(ee) {
      let {
        view: Pe,
        highlight: Ne,
        scrollSignal: qe,
        onScrolledIntoView: ye
      } = ee;
      const {
        t: Ye
      } = (0, se.D)(), {
        purchaseUnderWay: te,
        notice: le,
        needsLogin: Qe,
        buyPack: xe
      } = (0, cR.i)("banner");
      (0, IR.Z)(Pe.arm, "banner");
      const Re = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        var ee;
        qe > 0 && (null === (ee = Re.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }), ye())
      }), [qe]), (0, tN.jsxs)(yM.e, {
        level: 3,
        size: "medium",
        ref: Re,
        className: "NewPlayerDealBanner",
        children: [(0, tN.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, tN.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Ye("newPlayerDeal:title")
          }), (0, tN.jsx)(OR.b, {
            endsAt: Pe.endsAt
          })]
        }), (0, tN.jsx)(OR.f, {
          view: Pe,
          needsLogin: Qe,
          busy: te,
          highlight: Ne,
          onBuy: ee => {
            xe(Pe, ee)
          }
        }), (0, tN.jsx)(iR.c, {
          notice: le,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Ne(39039);
    var bR = Ne(4593);

    function eL(ee) {
      let {
        wallet: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, tN.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, tN.jsx)("span", {
            children: Me("newPlayerDeal:giftable")
          }), (0, tN.jsx)(HM.d, {
            amount: (0, kN.getGiftableBalance)(Pe)
          }), (0, tN.jsx)("span", {
            children: Me("newPlayerDeal:ungiftable")
          }), (0, tN.jsx)(HM.d, {
            amount: Pe.ungiftable
          })]
        }), (0, tN.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Me("newPlayerDeal:ungiftableWhy")
        }), (0, tN.jsx)(eN.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Ne,
          children: Me("general:ok")
        })]
      })
    }

    function PL(ee) {
      WN.NotificationProvider.showCustomPopup({
        body: Pe => (0, tN.jsx)(eL, {
          wallet: ee,
          close: Pe
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const NL = {
        kind: "board"
      },
      ML = {
        display: "none"
      };
    let qL = !1;
    (0, rN.v)(QR.prefetchStoreOffers);
    const yL = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        show: Ne
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), {
        userContext: Ye
      } = (0, ye.d)(), te = (0, CN.usePurchasesAllowed)(), le = Ye !== YP.NULL_USER_CONTEXT, Qe = (0, Mx.n)(Ye, Ne), [xe, Re] = (0, IQ.d)(), {
        pageTabs: he
      } = (0, Me.useContext)(aP.j), {
        page: ue,
        urlMode: He,
        goTo: Xe
      } = (0, qx.e)(), de = function(ee) {
        return "superRank" === ee.kind ? "superRank" : "pack" === ee.kind ? ee.pack : null
      }(ue), {
        gameState: Ve
      } = (0, Le.m)(["gameState"]), Fe = (0, me.k)(), Se = "landingPage" === Ve;
      ! function(ee, Pe) {
        const [Ne] = (0, Me.useState)(yx.k), [qe, ye] = (0, Me.useState)(!1);
        Ne && Pe && !qe && ye(!0), (0, Yx.c)(Ne && qe && ee)
      }(Ne && Fe && Se, "pack" === ue.kind), (0, TN.h)(Ne), fR(Ne);
      const Ze = (0, bx.p)();
      (0, Me.useEffect)((() => {
        Fe && (0, QR.prefetchStoreOffers)(Se)
      }), [Fe, Se]), (0, Me.useEffect)((() => {
        Fe && !Ne && Se && (0, tx.x)()
      }), [Fe, Ne, Se]);
      const [je, Ke] = (0, Me.useState)(0), ze = (0, Me.useRef)(0), [We, ke] = (0, Me.useState)(null), [De, Je] = (0, Me.useState)(null), [ve, pe] = (0, Me.useState)(null), [Ae, Ue] = (0, Me.useState)(null), [we, Ee] = (0, Me.useState)(0), Te = (0, Me.useRef)(null), oe = (0, Me.useRef)(null), [ge, Ge] = (0, Me.useState)(!1), re = (0, Me.useRef)(null), Be = (0, Me.useRef)(null), Ce = (0, Me.useRef)(null), fe = (0, Me.useRef)(!1), Ie = (0, rN.G)(), ie = (0, Me.useRef)(0);

      function Oe() {
        Ke((ee => ee + 1))
      }(0, Me.useEffect)((() => {
        if (Ne) {
          if (qL = !0, (0, rN.n)(), Ie && Ie.seq !== ie.current) {
            var ee;
            ie.current = Ie.seq, "loginResume" !== Ie.source && (0, rN.B)();
            const Pe = (0, rN.c)(Ie);
            He || Xe(Pe), Ue(null !== (ee = Ie.highlight) && void 0 !== ee ? ee : null);
            const Ne = "newPlayerDeal" === Ie.source || "loginResume" === Ie.source && void 0 !== Ie.highlight && (0, IR.g)(Ye).includes(Ie.highlight);
            Ee((ee => Ne ? ee + 1 : 0)), Je(null), "gift" === Ie.mode && Ie.giftRecipientName ? Qe.choose(Ie.giftRecipientName, "prefilled") : Qe.clear(), "gift" !== Ie.mode || Ie.giftRecipientName || Oe()
          }
        } else Ee(0)
      }), [Ne, Ie]), (0, rN.D)(Ne, Ie, (ee => {
        (0, ne.reportAnalyticsClick)({
          id: "store.open",
          value: ee
        })
      }));
      const ce = (0, IR.V)(),
        ae = null !== Ae && null === ce && null === (0, IR.i)((0, IR.c)(Ye)) && (0, IR.g)(Ye).includes(Ae);
      (0, Me.useEffect)((() => {
        if (!Ae) return;
        const ee = setTimeout((() => {
          Ue(null)
        }), ae ? 15e3 : 4e3);
        return () => {
          clearTimeout(ee)
        }
      }), [Ae, ae]), (0, Me.useLayoutEffect)((() => {
        if (!Ne) return Be.current = null, void(Ce.current = null);
        var ee, Pe;
        if (de) return Be.current = de, void(null === (ee = oe.current) || void 0 === ee || null === (Pe = ee.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Pe || Pe.focus());
        const Me = Te.current;
        if (Me && Be.current) {
          const ee = Ce.current;
          null !== ee && (Me.scrollTop = ee);
          const Pe = Me.querySelector(`[data-store-item="${Be.current}"]`);
          if (Pe) {
            const Ne = Pe.getBoundingClientRect(),
              qe = Me.getBoundingClientRect();
            Pe.focus({
              preventScroll: null !== ee && Ne.bottom > qe.top && Ne.top < qe.bottom
            })
          }
          Be.current = null
        }
      }), [de, Ne]), (0, Me.useEffect)((() => {
        Je(null)
      }), [Qe.query, de]), (0, Me.useEffect)((() => {
        if (!ve) return;
        const ee = setTimeout((() => {
          pe(null)
        }), 8e3);
        return () => {
          clearTimeout(ee)
        }
      }), [ve]);
      const be = Ye.superRankInfo,
        eP = Ye.getOwnedCosmeticPacks(),
        PP = (0, Nx.q)(Qe.query),
        NP = (0, Nx.h)({
          mode: PP,
          playerKnown: le,
          superRankInfo: be,
          soldTierId: (0, SN.A)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: eP,
          packs: iQ.p,
          recipient: Qe.recipient
        }),
        MP = Ye.isLoggedIn();
      (0, Me.useEffect)((() => {
        if (!MP || !Ne) return;
        const ee = (0, IR.g)(Ye),
          Pe = (0, rN.B)((Pe => !0 !== Pe.newPlayerDeal && !ee.includes(Pe.item))),
          Me = Pe && (0, Nx.n)(Pe, iQ.p);
        Pe && Me && ((0, ne.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Pe.item
        }), (0, rN.o)(Me))
      }), [MP, Ne]);
      const qP = Ne && "gift" === PP,
        yP = (0, Me.useRef)(qP);
      yP.current = qP;
      const tP = "none" !== Qe.recipient.status,
        lP = (0, Me.useRef)(!1);
      (0, Me.useEffect)((() => {
        qP ? tP && !lP.current && (lP.current = !0, async function(ee) {
          var Pe;
          if ("gift" === (null === (Pe = (0, bR.j)()) || void 0 === Pe ? void 0 : Pe.show)) return void PL(bR.d);
          const Ne = await (0, kN.getPremiumCurrencyWallet)();
          null !== Ne && Ne.ungiftable > 0 && ee() && PL(Ne)
        }((() => yP.current))) : lP.current = !1
      }), [qP, tP]);
      const sP = (0, Nx.t)({
        superRankDaysLeft: NP.superRankDaysLeft,
        openedThisSession: qL || Ne,
        seenNewItems: (0, rN.k)()
      });
      (0, Me.useEffect)((() => {
        (0, rN.x)(sP)
      }), [sP]);
      const QP = "self" === PP,
        xP = ER(Ne, Ne && QP && "board" === ue.kind);
      if (!Ne || !te) return ge && Ge(!1), null;
      const RP = Re > xe,
        LP = RP && xe <= 700,
        mP = !LP && Re <= 420,
        hP = "gift" === PP ? (0, Nx.k)(Qe.recipient) : null,
        uP = null !== We,
        HP = "gift" === PP ? {
          name: hP,
          cosmetics: Qe.recipientCosmetics,
          gift: !0
        } : {
          name: le && Ye.getPlayerName() || null,
          cosmetics: Ye.getPlayerCosmetics(),
          gift: !1
        };

      function XP(ee, Pe) {
        (0, ne.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Pe?"gift":"self"}:${ee}`
        }), Pe && (Qe.recordGift(Pe.name, ee), dP(Pe))
      }

      function dP(ee) {
        (0, Mx.k)({
          name: ee.name,
          cosmetics: ee.cosmetics
        }), Xe(NL), pe((Pe => {
          var Ne;
          return {
            name: ee.name,
            seq: (null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.seq) && void 0 !== Ne ? Ne : 0) + 1
          }
        }))
      }
      async function VP(ee) {
        var Pe, Ne;
        if (fe.current) return;
        Je(null), Ue(null);
        const Me = "gift" === PP ? {
          name: (0, Nx.k)(Qe.recipient),
          cosmetics: Qe.recipientCosmetics
        } : null;
        if (Me && !Me.name) return void Oe();
        const qe = "superRank" === ee ? (0, SN.A)(Date.now()).id : (0, OQ.d)(ee),
          ye = (0, rN.j)();
        fe.current = !0;
        const Ye = await (0, ex.g)(qe, null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.name) && void 0 !== Pe ? Pe : null, LN.g, ye);
        if (fe.current = !1, !Ye) return;
        ke(ee);
        const te = await kN.premiumCurrencyWalletStore.purchase(qe, null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.name) && void 0 !== Ne ? Ne : null, Ye, ye);
        if (ke(null), te) return te === cQ.f.rankTierNotSold && (0, TN.b)(qe), void Je(te);
        XP(ee, Me), Me ? (0, Px.i)(Ye) : (0, uR.d)(qe)
      }
      const FP = MM()("Store", {
        StoreGift: "gift" === PP,
        StorePortrait: LP,
        StoreCompact: mP
      });
      let SP = null;
      if ("pack" === ue.kind) {
        const ee = ue.pack,
          Pe = NP.packs.find((Pe => Pe.pack === ee)),
          Ne = "error" === Qe.recipient.status ? Qe.recipient.error : null,
          Me = null !== De && void 0 !== De ? De : Ne;
        SP = (0, tN.jsx)(bP.b, {
          ref: oe,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, tN.jsx)(bQ.d, {
            pack: ee,
            onBack: () => {
              Xe(NL)
            },
            onPurchased: () => {
              XP(ee, null)
            },
            giftCta: Pe && (0, tN.jsx)(Qx.g, {
              state: "gift" === PP ? Pe.state : "needsRecipient",
              item: ee,
              price: (ZP = ee, "superRank" === ZP ? (0, SN.A)(Date.now()).price : (0, OQ.h)(ZP)),
              busy: uP,
              onAct: () => {
                VP(ee)
              },
              onNeedRecipient: () => {
                re.current ? re.current.focus() : (Xe(NL), Oe())
              },
              highlight: Ae === ee
            }),
            giftNote: Me && qe(Me),
            recipientInput: (0, tN.jsx)(sx.c, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: qe("socialBar:enterPlayerName"),
              giftRecipient: Qe,
              inputRef: re,
              text: Qe.query
            }),
            onBuyForYourself: Qe.clear,
            ownedPacks: eP,
            startAsGift: "gift" === PP,
            highlightCta: Ae === ee
          }, ee)
        })
      }
      var ZP;
      "superRank" === ue.kind && null !== NP.superRank && (SP = (0, tN.jsx)(bP.b, {
        ref: oe,
        className: MM()(FP, "StoreDetailView"),
        clearFoot: !0,
        children: (0, tN.jsx)(LR, {
          state: NP.superRank.state,
          daysLeft: NP.superRankDaysLeft,
          wearer: HP,
          mode: PP,
          giftName: hP,
          busy: uP,
          highlight: "superRank" === Ae,
          purchaseError: De,
          onBack: () => {
            Xe(NL)
          },
          onChooseRecipient: () => {
            Xe(NL), Oe()
          },
          onAct: () => {
            VP("superRank")
          }
        })
      }));
      const jP = null === SP;
      if (jP && !ge && Ge(!0), !jP && !ge) return SP;
      const KP = (0, tN.jsx)(lx.d, {
        selfName: le ? Ye.getPlayerName() : "",
        giftRecipient: Qe,
        suggestionsVersion: null !== (Pe = null === ve || void 0 === ve ? void 0 : ve.seq) && void 0 !== Pe ? Pe : 0,
        pulseSignal: jP ? je : 0,
        focusedSignalRef: ze,
        disabled: uP || !le,
        self: Ze ? "menu" : "radio",
        onAskForName: Oe
      });
      return (0, tN.jsxs)(tN.Fragment, {
        children: [SP, (0, tN.jsx)(bP.b, {
          className: FP,
          style: jP ? void 0 : ML,
          children: (0, tN.jsxs)("div", {
            ref: Te,
            className: "StoreScroller",
            onScroll: ee => {
              jP && (Ce.current = ee.currentTarget.scrollTop)
            },
            children: [(RP || he) && KP, !RP && !he && jP && (0, tN.jsx)(aP.h, {
              children: (0, tN.jsx)("div", {
                className: MM()("StoreBarControls", {
                  StoreCompact: mP
                }),
                children: KP
              })
            }), ve && (0, tN.jsxs)(yM.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                pe(null)
              },
              children: [(0, tN.jsx)(aQ.c, {
                showSignal: ve.seq
              }), Nx.d, " ", qe("store:giftSent", {
                name: ve.name
              })]
            }, ve.seq), !ve && De && (0, tN.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: qe(De)
            }), QP && xP.claimFailed, (0, tN.jsx)(tR, {
              layout: NP,
              hidden: !jP,
              mountAtOnce: null !== Be.current,
              bundleGift: "gift" === PP ? {
                recipientName: hP,
                lookingUp: "pending" === Qe.recipient.status,
                busy: uP,
                onNeedRecipient: Oe,
                onSent: ee => {
                  (0, ne.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), dP({
                    name: ee,
                    cosmetics: Qe.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Nx.x)(be),
              busy: uP,
              highlightItem: Ae,
              onOpen: function(ee) {
                (0, ne.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: ee
                }), Xe((0, rN.f)(ee))
              },
              onAct: VP,
              onNeedRecipient: Oe,
              dailyDropTile: QP && xP.tile,
              rankWearer: HP,
              portrait: LP,
              memberCoresShown: "self" === PP && Se,
              dealBanner: "self" === PP && null !== ce && (0, tN.jsx)(aR, {
                view: ce,
                highlight: Ae,
                scrollSignal: we,
                onScrolledIntoView: () => {
                  Ee(0)
                }
              })
            }), xP.reveal]
          })
        })]
      })
    }));
    var YL = Ne(12636),
      tL = Ne(5706),
      lL = (Ne(38408), Ne(3129)),
      sL = Ne(1847),
      QL = Ne(38416),
      xL = Ne(5519),
      RL = Ne(5388),
      LL = Ne(5547),
      mL = Ne(5531),
      hL = Ne(5634),
      uL = Ne(5567),
      HL = Ne(5410),
      XL = Ne(4198),
      dL = Ne(3090),
      VL = Ne(3169),
      FL = Ne(2714),
      SL = Ne(5499),
      ZL = Ne(5496),
      jL = Ne(3225),
      KL = Ne(1261),
      zL = Ne(5643);

    function WL(ee) {
      let {
        friends: Pe,
        loading: Ne,
        followsLeader: Me,
        showHiddenLocationWarning: qe
      } = ee;
      const {
        t: Ye
      } = (0, se.D)(), {
        userContext: te
      } = (0, ye.d)();
      return (0, tN.jsxs)(zL.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, tN.jsx)(mL.f, {
          label: (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)(PN.b, {
              name: FL.c
            }), " ", Ye("socialBar:friends")]
          }),
          meta: (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)(mL.b, {
              count: Pe.length
            }), Pe.length >= (0, KN.d)(te.getPlayerRanks()) && (0, tN.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: Ye("socialBar:limitReached")
            })]
          })
        }), qe && (0, tN.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, tN.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, tN.jsx)(PN.b, {
              name: "info-circle"
            })
          }), (0, tN.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: Ye("socialBar:locationIsHidden")
          })]
        }), Ne && (0, tN.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, tN.jsx)(NN.b, {})
        }), !Ne && 0 === Pe.length && (0, tN.jsx)(hL.d, {
          icon: "user-plus",
          children: Ye("socialBar:noFriends")
        }), !Ne && Pe.length > 0 && (0, tN.jsx)("div", {
          className: "PlayerRows",
          children: (0, tN.jsx)(ft.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [Pe],
            children: Pe.map(((ee, Ne) => (0, tN.jsx)(RL.i, {
              playerSocialPreview: ee,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: ee => {
                iN.d.removeFriendFromState(ee)
              },
              zIndex: Pe.length - Ne,
              children: (0, tN.jsx)(RL.e, {
                friend: ee,
                followsLeader: Me,
                analyticsSurface: "social_menu"
              })
            }, `${ee.name}_${ee.isError}`)))
          })
        })]
      })
    }
    var kL = Ne(5490);

    function DL(ee) {
      let {
        show: Pe
      } = ee;
      return Pe ? (0, tN.jsx)(JL, {}) : null
    }

    function JL() {
      const {
        t: ee
      } = (0, se.D)(), {
        followsLeader: Pe,
        partyInformation: Ne
      } = (0, lL.l)(), {
        loading: qe,
        friends: ye,
        requests: Ye,
        invites: te,
        sameNetwork: le
      } = (0, iN.q)(), {
        hideSocialLocationFrom: Qe
      } = (0, Le.m)(["hideSocialLocationFrom"]), xe = KL.l && (0, KN.n)(Qe), [Re, me] = (0, Me.useState)(jL.l);
      (0, Me.useEffect)((() => {
        (0, jL.c)()
      }), []);
      const he = Ye.map((ee => ee.name)),
        {
          state: ue,
          recentRequesters: He
        } = (0, HL.l)(),
        Xe = new Map([...("loaded" === ue.status ? ue.recentPlayers : []).map((ee => [ee.preview.name, ee])), ...He.map((ee => [ee.name, ee]))]);
      return (0, tN.jsx)(bP.b, {
        children: (0, tN.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, tN.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, tN.jsx)(QL.b, {
              children: !(0, kL.e)() && (0, tN.jsx)(xL.b, {
                title: ee("socialBar:inviteFriendsToParty"),
                players: (0, xL.g)(ye, Ne),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })
            }), (0, tN.jsxs)(zL.b, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, tN.jsx)(mL.f, {
                label: (0, tN.jsxs)(tN.Fragment, {
                  children: [(0, tN.jsx)(PN.b, {
                    name: "user-plus"
                  }), " ", ee("socialBar:addFriend")]
                })
              }), (0, tN.jsx)(ZL.b, {
                analyticsValue: "social_menu"
              }), (0, tN.jsx)(SL.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), te.length > 0 && (0, tN.jsxs)(zL.b, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, tN.jsx)(mL.f, {
                label: (0, tN.jsxs)(tN.Fragment, {
                  children: [(0, tN.jsx)(PN.b, {
                    name: "bell"
                  }), " ", ee("socialBar:invites")]
                }),
                meta: (0, tN.jsx)(mL.b, {
                  count: te.length
                })
              }), te.map((Pe => (0, tN.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, tN.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, tN.jsx)(XL.b, {
                    invite: Pe
                  })
                }), (0, tN.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, tN.jsx)(XL.c, {
                    invite: Pe
                  })
                }), (0, tN.jsx)(eN.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, dL.g)(Pe)
                  },
                  analyticsClick: (0, dL.j)(Pe, !0, "social_menu"),
                  children: "playRequest" === Pe.destination.kind ? ee("general:accept") : ee("general:join")
                }), (0, tN.jsx)(sL.i, {
                  tooltipInner: (0, tN.jsx)(tN.Fragment, {
                    children: ee("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, tN.jsx)(eN.i, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Re || void 0 === Re ? void 0 : Re.kind) && Re.inviteId === Pe.id,
                    onClick: () => {
                      iN.d.declineInvite(Pe.id)
                    },
                    analyticsClick: (0, dL.j)(Pe, !1, "social_menu"),
                    children: (0, tN.jsx)(PN.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, Pe.id)))]
            }), (0, tN.jsxs)(zL.b, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, tN.jsx)(mL.f, {
                label: (0, tN.jsxs)(tN.Fragment, {
                  children: [(0, tN.jsx)(PN.b, {
                    name: FL.f
                  }), " ", ee("socialBar:requests")]
                }),
                meta: (0, tN.jsxs)(tN.Fragment, {
                  children: [(0, tN.jsx)(mL.b, {
                    count: Ye.length
                  }), Ye.length === KN.s && (0, tN.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ee("socialBar:limitReached")
                  })]
                })
              }), qe && (0, tN.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, tN.jsx)(NN.b, {})
              }), !qe && 0 === Ye.length && (0, tN.jsx)(hL.d, {
                icon: "user-check",
                children: ee("socialBar:noFriendRequests")
              }), !qe && Ye.length > 0 && (0, tN.jsx)("div", {
                className: "PlayerRows",
                children: (0, tN.jsx)(ft.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Ye],
                  children: Ye.map(((Pe, Ne) => {
                    const Me = Xe.get(Pe.name);
                    return (0, tN.jsxs)(RL.i, {
                      playerSocialPreview: Pe,
                      zIndex: Ye.length - Ne,
                      padDefaultFocus: (0, jL.i)(Re, Pe.name, Ne),
                      status: Me && (0, tN.jsx)(uL.e, {
                        gameNameWithVariation: Me.gameNameWithVariation,
                        isPrivateLobby: Me.isPrivateLobby
                      }),
                      children: [(0, tN.jsx)(sL.i, {
                        tooltipInner: (0, tN.jsx)(tN.Fragment, {
                          children: ee("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, tN.jsx)(eN.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            me((0, jL.e)(he, Ne)), (0, VL.h)(Pe.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, tN.jsx)(PN.b, {
                            name: "check"
                          })
                        })
                      }), (0, tN.jsx)(sL.i, {
                        tooltipInner: (0, tN.jsx)(tN.Fragment, {
                          children: ee("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, tN.jsx)(eN.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            me((0, jL.e)(he, Ne)), (0, VL.h)(Pe.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, tN.jsx)(PN.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Pe.name}_${Pe.isError}`)
                  }))
                })
              })]
            }), (0, tN.jsx)(uL.i, {}), (KL.l || (0, Mq.i)()) && !qe && le.length > 0 && (0, tN.jsxs)(zL.b, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, tN.jsx)(mL.f, {
                label: (0, tN.jsxs)(tN.Fragment, {
                  children: [(0, tN.jsx)(PN.b, {
                    name: "wifi"
                  }), " ", ee("socialBar:sameNetwork")]
                }),
                meta: (0, tN.jsx)(mL.b, {
                  count: le.length
                })
              }), (0, tN.jsx)(LL.c, {
                players: le,
                friends: ye,
                followsLeader: Pe
              })]
            })]
          }), (0, tN.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, tN.jsx)(WL, {
              friends: ye,
              loading: qe,
              followsLeader: Pe,
              showHiddenLocationWarning: xe
            })
          })]
        })
      })
    }
    var vL = Ne(5154),
      pL = Ne(3228),
      AL = Ne(5318),
      nL = Ne(2091);
    let UL = null,
      wL = 0;
    var EL = Ne(39051),
      TL = Ne(1199),
      oL = Ne(5113);

    function gL(ee) {
      let {
        count: Pe,
        claiming: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return 0 === Pe ? null : (0, tN.jsx)(eN.m, {
        className: "SeasonPassClaimAllButton",
        loading: Ne,
        onClick: () => {
          TY.b.claimAll().catch((ee => {
            console.error("Failed to claim all season pass rewards", ee)
          }))
        },
        children: Me("seasonPass:claimAll", {
          count: Pe
        })
      })
    }

    function GL(ee) {
      let {
        view: Pe,
        claiming: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)(), {
        userContext: qe
      } = (0, ye.d)(), {
        config: Ye,
        state: te,
        tier: le,
        xpIntoTier: Qe,
        xpForNextTier: xe,
        placeholder: Re
      } = Pe, Le = Date.now(), me = (0, AL.k)(Pe, Le), he = le >= Ye.tierCount, ue = !Re && me && !he && xe > 0, He = xe > 0 && !he ? Math.min(100, Qe / xe * 100) : 100, Xe = (0, AL.f)(Pe, Le);
      return (0, tN.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, tN.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, tN.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, tN.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Me("seasonPass:titleSeason", {
                season: (0, sQ.G)(Me, te.seasonId)
              })
            }), (0, tN.jsx)(sL.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, tN.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, tN.jsx)("li", {
                  children: Me("seasonPass:infoEarnXp", {
                    xp: EL.c
                  })
                }), (0, tN.jsx)("li", {
                  children: Me("seasonPass:infoTiers", {
                    xp: Ye.xpPerTier,
                    tiers: Ye.tierCount
                  })
                }), (0, tN.jsx)("li", {
                  children: Me("seasonPass:infoTracks")
                }), (0, tN.jsx)("li", {
                  children: Me("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, tN.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, tN.jsx)(PN.b, {
              name: "hourglass"
            }), " ", me ? Me("seasonPass:endsIn", {
              time: (0, oL.d)((Pe.endsAtMs - Le) / 6e4)
            }) : (0, sQ.b)(Pe.claimEndsAtMs, Me, Le)]
          })]
        }), (0, tN.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, tN.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, tN.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Me("seasonPass:tier"),
              "aria-label": Re ? void 0 : `${Me("seasonPass:tier")} ${le}`,
              children: !Re && le
            }), (0, tN.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Re ? void 0 : Math.round(He),
              "aria-busy": Re,
              children: [(0, tN.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${He}%`
                }
              }), (0, tN.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!Re && he && Me("seasonPass:passComplete"), ue && Me("seasonPass:xpProgress", {
                  xp: Qe,
                  xpForNextTier: xe
                })]
              })]
            }), ue && (0, tN.jsxs)(tN.Fragment, {
              children: [(0, tN.jsx)(PN.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, tN.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: le + 1
              })]
            })]
          }), (0, tN.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [me && !he && Xe && (0, tN.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, tN.jsx)(PN.b, {
                name: "angles-up"
              }), " ", Me("seasonPass:xpBoostActive", {
                multiplier: Xe.multiplier,
                time: (0, oL.d)(Math.ceil((Xe.endsAtMs - Le) / 6e4))
              })]
            }), me && !he && !Xe && (0, tN.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Me("seasonPass:playToEarn")
            }), qe.type === TL.d.ANONYMOUS && (0, tN.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Me("seasonPass:logInToKeep")
            })]
          })]
        }), (0, tN.jsx)(gL, {
          count: Pe.claimable.length,
          claiming: Ne
        })]
      })
    }
    var rL = Ne(5174),
      BL = Ne(5037),
      CL = Ne(39058),
      fL = Ne(39073),
      IL = Ne(39071);

    function iL(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: qe
      } = (0, se.D)(), {
        config: ye,
        state: Ye
      } = Pe, te = ye.tierCount, le = (0, AL.k)(Pe) ? (0, vL.j)(ye, Ye.xp, te) : null, [Qe, xe] = (0, Me.useState)(null), Re = (0, Me.useRef)(!0);
      if ((0, Me.useEffect)((() => (Re.current = !0, () => {
          Re.current = !1
        })), []), null === le && null === Qe) return null;
      return (0, tN.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, tN.jsx)(sL.i, {
          tooltipInner: (0, tN.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Ne(Ye.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, tN.jsx)(eN.m, {
            loading: null !== Qe,
            onClick: () => {
              null !== le && null === Qe && (async ee => {
                const Pe = (0, vL.f)(ye, {
                  tier: te,
                  track: Ye.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, IL.d)(Ne, qe.code, Pe, te, ee)) return;
                xe(ee);
                const Me = await (0, IL.f)(te, ee);
                Re.current && xe(null), null !== Me && Hq.g.showMessage({
                  translationKey: Me
                })
              })(le)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${te}:${le}`
            },
            children: (0, tN.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Ne("seasonPass:unlockAll"), (0, tN.jsx)("span", {
                children: "\xb7"
              }), (0, tN.jsx)(HM.d, {
                amount: null !== le && void 0 !== le ? le : Qe
              })]
            })
          })
        })
      })
    }
    var OL = Ne(39076),
      cL = Ne(38695),
      aL = Ne(7206),
      bL = Ne(948);
    const em = {
      display: "none"
    };

    function Pm(ee) {
      const [Pe, Ne] = (0, Me.useState)({
        show: ee,
        key: 0,
        hiddenKeys: []
      });
      Pe.show !== ee && Ne(ee ? {
        ...Pe,
        show: ee
      } : {
        show: ee,
        key: Pe.key + 1,
        hiddenKeys: [...Pe.hiddenKeys, Pe.key]
      });
      const qe = Pe.hiddenKeys.length > 0;
      return (0, Me.useEffect)((() => {
        if (qe) return (0, bL.d)((() => {
          Ne((ee => ({
            ...ee,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [qe]), ee ? {
        keys: [...Pe.hiddenKeys, Pe.key],
        shownKey: Pe.key
      } : {
        keys: Pe.hiddenKeys,
        shownKey: null
      }
    }
    const Nm = {
        left: 1,
        right: 1
      },
      Mm = {
        left: 0,
        right: 0
      };

    function qm(ee) {
      var Pe, Ne;
      let {
        view: qe,
        claimingKeys: Ye,
        hyperWaitingCount: te,
        onClaim: le,
        hidden: Qe = !1
      } = ee;
      const {
        t: xe
      } = (0, se.D)(), Re = (0, Me.useRef)(null), Le = (0, Me.useRef)(null);
      (0, Jx.e)(Le);
      const {
        config: me,
        tier: he,
        xpIntoTier: ue,
        xpForNextTier: He,
        state: Xe
      } = qe, de = (0, ye.d)().userContext.getOwnedCosmeticPacks(), Ve = (0, AL.k)(qe), Fe = (0, fL.l)(Xe.hasHyperRank, Ve), Se = (0, Me.useRef)(!1);
      (0, Me.useLayoutEffect)((() => {
        qe.placeholder || (Se.current = !1)
      }), [qe.placeholder]);
      const Ze = null !== (Pe = null === (Ne = qe.claimable[0]) || void 0 === Ne ? void 0 : Ne.tier) && void 0 !== Pe ? Pe : Math.min(he + 1, me.tierCount),
        {
          drawn: je,
          allDrawn: Ke,
          show: ze,
          showAll: We
        } = (0, aL.i)(me.tierCount, ym, Qe),
        ke = (0, Me.useRef)(null);
      (0, Me.useLayoutEffect)((() => {
        const ee = Re.current;
        if (!Se.current) {
          var Pe;
          const Ne = ee.querySelector(`[data-tier="${Ze}"]`).getBoundingClientRect(),
            Me = ee.getBoundingClientRect(),
            qe = !0 === (null === (Pe = (0, Mq.p)()) || void 0 === Pe ? void 0 : Pe.blockPassTargetClearOfFinal) ? getComputedStyle(ee) : null,
            ye = null === qe ? 0 : parseFloat(qe.scrollPaddingRight),
            Ye = null === qe ? 0 : parseFloat(qe.scrollPaddingBottom);
          ee.scrollLeft += Ne.left - Me.left - .3 * (ee.clientWidth - ye), ee.scrollTop += Ne.top - Me.top - .3 * (ee.clientHeight - Ye), ke.current = {
            left: ee.scrollLeft,
            top: ee.scrollTop
          }
        }
        Ke || ze((0, aL.b)(ee, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [Ze, qe.placeholder]), (0, Me.useLayoutEffect)((() => {
        if (Ke) return;
        const ee = Re.current;
        return (0, aL.f)(ee, (() => {
          ze((0, aL.b)(ee, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Ke, ze]), (0, cL.d)(Re, {
        onWheel: () => {
          Se.current = !0
        }
      });
      const De = He > 0 ? ue / He : 1;
      return (0, tN.jsxs)("div", {
        className: MM()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Xe.hasHyperRank
        }),
        style: Qe ? em : void 0,
        children: [(0, tN.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, tN.jsxs)("div", {
            className: MM()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Xe.hasHyperRank || Fe
            }),
            ref: Le,
            children: [(0, tN.jsx)(BL.d, {
              track: "hyper",
              name: xe("seasonPass:hyperTrack"),
              locked: !Xe.hasHyperRank
            }), (0, tN.jsx)(fL.e, {
              waitingCount: te,
              hasHyperRank: Xe.hasHyperRank,
              accruing: Ve
            })]
          }), (0, tN.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, tN.jsx)(BL.d, {
              track: "free",
              name: xe("seasonPass:freeTrack")
            })
          })]
        }), (0, tN.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Re,
          onPointerDown: () => {
            Se.current = !0
          },
          onScroll: ee => {
            const Pe = ke.current,
              {
                scrollLeft: Ne,
                scrollTop: Me
              } = ee.currentTarget;
            Ke || (null === Pe || void 0 === Pe ? void 0 : Pe.left) === Ne && Pe.top === Me || We()
          },
          children: (0, tN.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [me.tiers.map((ee => {
              const Pe = ee.tier,
                Ne = function(ee, Pe, Ne) {
                  if (ee <= Pe) return "reached";
                  return Ne && ee === Pe + 1 ? "earning" : "locked"
                }(Pe, he, Ve),
                Me = "earning" === Ne,
                ye = Pe === me.tierCount,
                te = function(ee, Pe, Ne, Me, qe) {
                  const ye = Math.max(0, Math.min(1, qe));
                  if (ee < Pe) return Nm;
                  const Ye = Me && Pe < Ne;
                  return ee === Pe ? Ye ? {
                    left: 1,
                    right: Math.min(1, 2 * ye)
                  } : Nm : Ye && ee === Pe + 1 ? {
                    left: 0 === Pe ? ye : Math.max(0, 2 * ye - 1),
                    right: 0
                  } : Mm
                }(Pe, he, me.tierCount, Ve, De);
              return (0, tN.jsx)(Ym, {
                tierRewards: ee,
                final: ye,
                drawTiles: ye || Pe >= je.from && Pe <= je.to,
                nodeState: Ne,
                roadFillLeft: te.left,
                roadFillRight: te.right,
                progress: Me ? De : 0,
                freeState: qe.tileState({
                  tier: Pe,
                  track: "free"
                }),
                hyperState: qe.tileState({
                  tier: Pe,
                  track: "hyper"
                }),
                freeClaiming: Ye.has((0, AL.r)({
                  tier: Pe,
                  track: "free"
                })),
                hyperClaiming: Ye.has((0, AL.r)({
                  tier: Pe,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, sQ.j)(me, {
                  tier: Pe,
                  track: "free"
                }, de),
                hyperOwnedSuperGems: (0, sQ.j)(me, {
                  tier: Pe,
                  track: "hyper"
                }, de),
                hasHyperRank: Xe.hasHyperRank,
                onClaim: le
              }, Pe)
            })), !qe.placeholder && (0, tN.jsx)(iL, {
              view: qe
            })]
          })
        })]
      })
    }
    const ym = 2;
    const Ym = (0, Me.memo)((function(ee) {
      let {
        tierRewards: Pe,
        final: Ne,
        drawTiles: Me,
        nodeState: qe,
        roadFillLeft: ye,
        roadFillRight: Ye,
        progress: te,
        freeState: le,
        hyperState: se,
        freeClaiming: Qe,
        hyperClaiming: xe,
        freeOwnedSuperGems: Re,
        hyperOwnedSuperGems: Le,
        hasHyperRank: me,
        onClaim: he
      } = ee;
      const {
        tier: ue
      } = Pe;
      return (0, tN.jsxs)("div", {
        className: MM()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Ne
        }),
        "data-tier": ue,
        children: [(0, tN.jsx)(sm, {
          tier: ue,
          track: "hyper",
          reward: Me ? Pe.hyper : null,
          tileState: se,
          claiming: xe,
          ownedSuperGems: Le,
          hyperMark: lm(me, se),
          final: Ne,
          onClaim: he
        }), (0, tN.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, tN.jsx)(tm, {
            side: "left",
            fill: ye
          }), (0, tN.jsx)(tm, {
            side: "right",
            fill: Ye
          }), (0, tN.jsx)(OL.c, {
            tier: ue,
            state: qe,
            progress: te
          })]
        }), (0, tN.jsx)(sm, {
          tier: ue,
          track: "free",
          reward: Me ? Pe.free : null,
          tileState: le,
          claiming: Qe,
          ownedSuperGems: Re,
          hyperMark: null,
          final: Ne,
          onClaim: he
        })]
      })
    }));

    function tm(ee) {
      let {
        side: Pe,
        fill: Ne
      } = ee;
      return (0, tN.jsx)("span", {
        className: MM()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === Pe,
          SeasonPassTrackRoadRight: "right" === Pe,
          SeasonPassTrackRoadFilled: Ne >= 1
        }),
        children: Ne > 0 && Ne < 1 && (0, tN.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Ne
          }
        })
      })
    }

    function lm(ee, Pe) {
      return ee ? null : "claimed" === Pe ? "bolt" : "padlock"
    }

    function sm(ee) {
      let {
        tier: Pe,
        track: Ne,
        reward: Me,
        tileState: qe,
        claiming: ye,
        ownedSuperGems: Ye,
        hyperMark: te,
        final: le,
        onClaim: Qe
      } = ee;
      const {
        t: xe
      } = (0, se.D)();
      return Me ? (0, tN.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ne}`,
        children: (0, tN.jsx)(rL.f, {
          reward: Me,
          tileState: qe,
          track: Ne,
          size: "large",
          onClaim: () => {
            Qe({
              tier: Pe,
              track: Ne
            })
          },
          claiming: ye,
          hyperMark: te,
          ownedSuperGems: Ye,
          onPreview: () => {
            (0, CL.k)(Me, {
              tier: Pe,
              track: Ne
            })
          },
          children: le && (0, tN.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: xe("seasonPass:finalReward")
          })
        })
      }) : (0, tN.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Ne}`
      })
    }
    var Qm = Ne(5334),
      xm = (Ne(39082), Ne(7187)),
      Rm = Ne(4996);

    function Lm(ee, Pe) {
      return null === ee ? {
        name: Pe("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : mm(ee)
    }

    function mm(ee) {
      var Pe;
      return {
        name: null !== (Pe = iQ.d[ee].displayName) && void 0 !== Pe ? Pe : ee,
        previewUrl: (0, Rm.c)(ee)
      }
    }

    function hm(ee) {
      let {
        className: Pe,
        onBeforeOpen: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, CN.usePurchasesAllowed)() ? (0, tN.jsxs)(eN.m, {
        className: Pe,
        onClick: () => {
          null === Ne || void 0 === Ne || Ne(), (0, rN.o)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, tN.jsx)(PN.b, {
          name: "gift"
        }), " ", Me("store:sendGift")]
      }) : null
    }

    function um(ee, Pe, Ne) {
      let Me = null;
      return null !== Ne && (Me = Ne.unlocked[Pe] ? 0 : ee.superGems - Ne.superGems), {
        pack: ee.pack,
        earnedBy: (0, tN.jsx)(HM.d, {
          amount: ee.superGems
        }),
        toGo: Me
      }
    }

    function Hm(ee, Pe) {
      (0, CL.h)((0, tN.jsx)(Xm, {
        prize: ee,
        accruing: Pe
      }))
    }

    function Xm(ee) {
      let {
        prize: {
          pack: Pe,
          earnedBy: Ne,
          toGo: qe,
          topPlaces: ye
        },
        accruing: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), le = Lm(Pe, te), Qe = (0, Me.useMemo)((() => null === Pe ? null : (0, sQ.l)(Pe)), [Pe]), xe = function(ee, Pe, Ne) {
        if (null === Pe) return null;
        if (0 === Pe) return ee("seasonPass:giftingUnlocked");
        return Ne ? ee("seasonPass:giftingPreviewLocked", {
          superGems: Pe.toLocaleString()
        }) : ee("seasonPass:seasonOver")
      }(te, qe, Ye);
      return (0, tN.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, tN.jsx)(rR.b, {
          children: le.name
        }), (0, tN.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, tN.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Ne
          }), (0, tN.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, tN.jsx)(PN.b, {
              name: "gift"
            }), te("seasonPass:giftingTab")]
          })]
        }), (0, tN.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Qe && (0, tN.jsx)(CL.c, {
            outfit: Qe
          }), null === Qe && (0, tN.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, tN.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== le.previewUrl && (0, tN.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: le.previewUrl,
                alt: "",
                draggable: !1
              }), null === le.previewUrl && (0, tN.jsx)(PN.b, {
                name: "crown"
              })]
            })
          })]
        }), null === Pe && (0, tN.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: te("seasonPass:giftingUltraCharacterText")
        }), null !== Pe && void 0 !== ye && (0, tN.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, tN.jsx)(nx.c, {
            tier: iQ.d[Pe].tier
          }), te("seasonPass:giftingTopPrizeText", {
            places: ye
          })]
        }), null !== xe && (0, tN.jsxs)("div", {
          className: MM()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === qe
          }),
          children: [(0, tN.jsx)(PN.b, {
            name: 0 === qe ? "check" : "lock"
          }), xe]
        }), 0 !== qe && Ye && (0, tN.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, tN.jsx)(hm, {
            onBeforeOpen: CL.e
          })
        })]
      })
    }
    var dm = Ne(5307);

    function Vm(ee) {
      let {
        config: Pe,
        own: Ne,
        accruing: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), ye = (0, CN.usePurchasesAllowed)(), Ye = (0, dm.f)(Me && ye);
      return (0, tN.jsxs)(yM.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, tN.jsxs)("div", {
          children: [(0, tN.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, tN.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: qe("seasonPass:giftingExplainerTitle")
            }), (0, tN.jsx)(sL.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, tN.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, tN.jsx)("li", {
                  children: qe("seasonPass:giftingUltraCharacterText")
                }), (0, tN.jsx)("li", {
                  children: qe("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, tN.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: qe("seasonPass:giftingExplainerText")
          })]
        }), (0, tN.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Pe.tiers.map(((ee, Pe) => (0, tN.jsx)(Fm, {
            prize: um(ee, Pe, Ne),
            accruing: Me
          }, ee.pack))), (0, tN.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Pe.topPacks.map(((ee, Pe) => {
            let {
              pack: ye,
              places: Ye
            } = ee;
            return (0, tN.jsx)(Fm, {
              prize: {
                pack: ye,
                earnedBy: qe("seasonPass:giftingTopPlaces", {
                  places: Ye
                }),
                toGo: null !== Ne && void 0 !== Ne && Ne.topPacksOwned[Pe] ? 0 : null,
                topPlaces: Ye
              },
              accruing: Me
            }, ye)
          })), (0, tN.jsx)(Fm, {
            prize: {
              pack: null,
              earnedBy: qe("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Me
          })]
        }), Me && (0, tN.jsx)(hm, {
          className: "SeasonGiftingExplainerCta"
        }), Ye && (0, tN.jsx)(dm.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function Fm(ee) {
      let {
        prize: Pe,
        accruing: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)(), qe = Lm(Pe.pack, Me);
      return (0, tN.jsxs)("button", {
        type: "button",
        className: MM()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Pe.pack
        }),
        onClick: () => {
          Hm(Pe, Ne)
        },
        children: [(0, tN.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== qe.previewUrl && (0, tN.jsx)("img", {
            src: qe.previewUrl,
            alt: "",
            draggable: !1
          }), null === qe.previewUrl && (0, tN.jsx)(PN.b, {
            name: "crown"
          })]
        }), (0, tN.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: qe.name
        }), (0, tN.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Pe.earnedBy
        })]
      })
    }
    Ne(39089);
    var Sm = Ne(7189),
      Zm = Ne(5145),
      jm = Ne(4928);

    function Km(ee) {
      var Pe, Ne;
      let {
        leaderboard: Me,
        config: qe,
        accruing: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), le = (0, xm.f)(Me), Qe = (0, Rm.c)((0, Sm.f)(qe).pack), {
        userContext: xe
      } = (0, ye.d)(), Re = (0, Sm.j)(qe.tiers, Me.own.superGems, xe.playerHasRank("developer"), !0 === Me.totalsForAll) ? Me.own.superGems : null, Le = qe.tiers.length, me = void 0 !== Me.around && Me.around.length > 0 ? Me.around : null, he = null !== me && me[0].rank > (null !== (Pe = null === (Ne = Me.entries.at(-1)) || void 0 === Ne ? void 0 : Ne.rank) && void 0 !== Pe ? Pe : 0) + 1;
      return (0, tN.jsxs)(yM.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, tN.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: te("seasonPass:giftingLeaderboard")
        }), 0 === Me.entries.length && (0, tN.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: te("seasonPass:giftingEmpty")
        }), Me.entries.length > 0 && (0, tN.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Me.entries.map((ee => (0, tN.jsx)(zm, {
            entry: ee,
            totalsForAll: !0 === Me.totalsForAll,
            config: qe,
            accruing: Ye,
            topPackUrl: Qe,
            lastTier: Le
          }, ee.player.name)))
        }), null !== me && (0, tN.jsxs)("div", {
          className: MM()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === Me.totalsForAll
          }),
          children: [he && (0, tN.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, tN.jsx)(PN.b, {
              name: "ellipsis"
            })
          }), (0, tN.jsx)("ol", {
            className: MM()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !he
            }),
            role: "list",
            children: me.map((ee => (0, tN.jsx)(zm, {
              entry: ee,
              totalsForAll: !0 === Me.totalsForAll,
              config: qe,
              accruing: Ye,
              topPackUrl: Qe,
              lastTier: Le
            }, ee.player.name)))
          })]
        }), null === me && null !== le && (0, tN.jsxs)("div", {
          className: MM()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === Me.totalsForAll
          }),
          children: ["number" === typeof le && (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)("span", {
              className: "SeasonGiftingRank",
              children: le.toLocaleString()
            }), (0, tN.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: te("seasonPass:giftingYou")
            })]
          }), "unnumbered" === le && (0, tN.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: te("seasonPass:giftingYou")
          }), "unranked" === le && (0, tN.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: te("seasonPass:giftingNotRanked", {
              places: Zm.g.toLocaleString()
            })
          }), (0, tN.jsx)(Dm, {
            superGems: Re,
            lastTier: Le
          })]
        })]
      })
    }

    function zm(ee) {
      let {
        entry: Pe,
        totalsForAll: Ne,
        config: Me,
        accruing: qe,
        topPackUrl: ye,
        lastTier: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)();
      return (0, tN.jsxs)("li", {
        className: MM()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: Pe.isOwn,
          SeasonGiftingRowTop: null !== Pe.topPlace
        }),
        children: [(0, tN.jsx)("span", {
          className: "SeasonGiftingRank",
          children: Pe.rank.toLocaleString()
        }), (0, tN.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, tN.jsx)(jm.f, {
            playerSocialPreview: {
              ...Pe.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Ne && (0, tN.jsx)(km, {
          topPlace: Pe.topPlace,
          config: Me,
          accruing: qe
        }), !Ne && (0, tN.jsxs)(tN.Fragment, {
          children: [1 === Pe.topPlace && (0, tN.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: te("seasonPass:giftingWinsCharacter"),
            "aria-label": te("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, tN.jsx)(PN.b, {
              name: "crown"
            })
          }), null !== Pe.topPlace && null !== ye && (0, tN.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: ye,
            alt: te("seasonPass:giftingWinsCape"),
            title: te("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, tN.jsx)(Dm, {
          superGems: Pe.superGems,
          lastTier: Ye
        })]
      })
    }
    const Wm = {
      seasonGifting1GiftBot: "robot"
    };

    function km(ee) {
      let {
        topPlace: Pe,
        config: Ne,
        accruing: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), Ye = (0, ye.d)().userContext.getOwnedCosmeticPacks();
      if (null === Pe) return null;
      const te = [];
      1 === Pe && te.push({
        key: "ultra",
        name: qe("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: qe("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const le = [...Ne.topPacks].sort(((ee, Pe) => ee.places - Pe.places));
      for (const {
          pack: ye,
          places: se
        }
        of le)
        if (Pe <= se) {
          var Qe;
          const ee = mm(ye);
          te.push({
            key: ye,
            name: ee.name,
            previewUrl: ee.previewUrl,
            icon: null !== (Qe = Wm[ye]) && void 0 !== Qe ? Qe : null,
            prize: {
              pack: ye,
              earnedBy: qe("seasonPass:giftingTopPlaces", {
                places: se
              }),
              toGo: Ye.includes(ye) ? 0 : null,
              topPlaces: se
            }
          })
        } return (0, tN.jsx)(tN.Fragment, {
        children: te.map((ee => {
          let {
            key: Pe,
            name: Ne,
            previewUrl: qe,
            icon: ye,
            prize: Ye
          } = ee;
          return (0, tN.jsxs)("button", {
            type: "button",
            className: MM()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === ye
            }),
            title: Ne,
            "aria-label": Ne,
            onClick: () => {
              Hm(Ye, Me)
            },
            children: [null !== ye && (0, tN.jsx)(PN.b, {
              name: ye
            }), null === ye && null !== qe && (0, tN.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: qe,
              alt: "",
              draggable: !1
            })]
          }, Pe)
        }))
      })
    }

    function Dm(ee) {
      let {
        superGems: Pe,
        lastTier: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return null === Pe ? (0, tN.jsx)(sL.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Me("seasonPass:giftingTotalsHidden", {
          tier: Ne
        })
      }) : (0, tN.jsx)(HM.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Pe
      })
    }

    function Jm(ee) {
      var Pe, Ne;
      let {
        config: qe,
        own: ye,
        accruing: Ye
      } = ee;
      const {
        t: te
      } = (0, se.D)(), le = null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.superGems) && void 0 !== Pe ? Pe : 0, Qe = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.unlocked) && void 0 !== Ne ? Ne : [], xe = qe.tiers[qe.tiers.length - 1], Re = null !== ye && Qe.every(Boolean), Le = Math.min((0, Sm.b)(qe.tiers, le), qe.tiers.length - 1);
      return (0, tN.jsxs)(yM.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, tN.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, tN.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: te("seasonPass:giftingYourGifts")
          }), Re && Ye && (0, tN.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: te("seasonPass:giftingAllUnlocked")
          }), !Ye && (0, tN.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: te("seasonPass:seasonOver")
          })]
        }), null !== ye && (0, tN.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": te("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": xe.superGems,
          "aria-valuenow": Math.min(le, xe.superGems),
          "aria-valuetext": te("seasonPass:giftingTotalA11y", {
            superGems: le.toLocaleString()
          })
        }), (0, tN.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: qe.tiers.map(((ee, Pe) => {
            const Ne = mm(ee.pack),
              se = (0, xm.d)(qe.tiers, Pe, le);
            return (0, tN.jsxs)(Me.Fragment, {
              children: [(0, tN.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, tN.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * se + "%"
                  }
                }), null !== ye && Pe === Le && (0, tN.jsx)(yM.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": se
                  },
                  children: (0, tN.jsx)(HM.d, {
                    amount: le
                  })
                })]
              }), (0, tN.jsxs)("button", {
                type: "button",
                className: MM()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Qe[Pe]
                }),
                onClick: () => {
                  Hm(um(ee, Pe, ye), Ye)
                },
                children: [(0, tN.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, tN.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: te("seasonPass:previewTier", {
                      tier: Pe + 1
                    })
                  }), null !== Ne.previewUrl && (0, tN.jsx)("img", {
                    src: Ne.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Qe[Pe] && (0, tN.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: te("seasonPass:giftingUnlocked"),
                    children: (0, tN.jsx)(PN.b, {
                      name: "check"
                    })
                  })]
                }), (0, tN.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Ne.name
                }), (0, tN.jsx)(HM.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ee.superGems
                })]
              })]
            }, ee.pack)
          }))
        })]
      })
    }

    function pm(ee) {
      let {
        message: Pe,
        onRetry: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, tN.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, tN.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Pe
        }), (0, tN.jsx)(eN.e, {
          className: "SeasonPassScreenRetry",
          onClick: Ne,
          children: Me("seasonPass:retry")
        })]
      })
    }
    var Am = Ne(7195);

    function nm(ee) {
      let {
        seasonId: Pe,
        config: Ne,
        accruing: Me
      } = ee;
      const {
        t: qe
      } = (0, se.D)(), {
        state: Ye,
        retry: te
      } = (0, Am.b)(Pe, !0), le = (0, ye.d)().userContext.getOwnedCosmeticPacks(), Qe = "loaded" === Ye.status ? {
        superGems: Ye.leaderboard.own.superGems,
        unlocked: (0, xm.i)(Ne.tiers, Ye.leaderboard.own.superGems, le),
        topPacksOwned: Ne.topPacks.map((ee => {
          let {
            pack: Pe
          } = ee;
          return le.includes(Pe)
        }))
      } : null;
      return (0, tN.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, tN.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Ye.status && (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)(Jm, {
              config: Ne,
              own: null,
              accruing: Me
            }), (0, tN.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, tN.jsx)(NN.b, {})
            })]
          }), "error" === Ye.status && (0, tN.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, tN.jsx)(pm, {
              message: qe("seasonPass:errorLoadGifting"),
              onRetry: te
            })
          }), "loaded" === Ye.status && null !== Qe && (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)(Jm, {
              config: Ne,
              own: Qe,
              accruing: Me
            }), (0, tN.jsx)(Km, {
              leaderboard: Ye.leaderboard,
              config: Ne,
              accruing: Me
            })]
          })]
        }), (0, tN.jsx)(Vm, {
          config: Ne,
          own: Qe,
          accruing: Me
        })]
      })
    }
    var Um = Ne(10322);

    function wm(ee) {
      let {
        show: Pe
      } = ee;
      const {
        keys: Ne,
        shownKey: Me
      } = Pm(Pe);
      return (0, tN.jsx)(tN.Fragment, {
        children: Ne.map((ee => (0, tN.jsx)(Em, {
          show: ee === Me
        }, ee)))
      })
    }

    function Em(ee) {
      let {
        show: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), qe = (0, TY.d)();
      (0, Me.useEffect)((() => Pe ? CL.e : void 0), [Pe]);
      const [Ye, te] = (0, pL.g)(Pe, (ee => {
        (0, ne.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ee
        })
      })), {
        userContext: le
      } = (0, ye.d)(), Qe = "loaded" === qe.status ? qe.view : "noSeason" === qe.status ? null : function(ee) {
        var Pe;
        let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Me = (0, Ex.u)(Ne),
          qe = (0, nL.g)(Me);
        if (null === qe) return null;
        if ((null === (Pe = UL) || void 0 === Pe ? void 0 : Pe.config) !== qe || UL.state.hasHyperRank !== ee || wL !== (0, Ex.g)()) {
          wL = (0, Ex.g)();
          const Pe = {
            seasonId: qe.seasonId,
            seasonNumber: qe.seasonNumber,
            xp: 0,
            endsInMs: qe.endsAtMs - Me,
            claimEndsInMs: qe.endsAtMs + qe.claimGraceMs - Me,
            hasHyperRank: ee,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          UL = {
            ...(0, AL.e)(qe, Pe, Ne),
            claimable: [],
            placeholder: !0
          }
        }
        return UL
      }(le.getPlayerRanks().includes("hyper"));
      return (0, tN.jsxs)(bP.b, {
        className: "SeasonPassScreen",
        style: Pe ? void 0 : em,
        bleed: !0,
        children: [null === Qe && "loading" === qe.status && (0, tN.jsx)(NN.b, {}), null === Qe && "error" === qe.status && (0, tN.jsx)(Tm, {}), "noSeason" === qe.status && (0, tN.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, tN.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, sQ.f)(Ne)
          })
        }), null !== Qe && (0, tN.jsx)(gm, {
          show: Pe,
          view: Qe,
          claimingKeys: "loaded" === qe.status ? qe.claimingKeys : om,
          loadFailed: "error" === qe.status,
          tab: Ye,
          onTabChange: te
        })]
      })
    }

    function Tm() {
      const {
        t: ee
      } = (0, se.D)();
      return (0, tN.jsx)(pm, {
        message: ee("seasonPass:errorLoad"),
        onRetry: () => {
          TY.b.retry()
        }
      })
    }
    const om = new Set;

    function gm(ee) {
      let {
        show: Pe,
        view: Ne,
        claimingKeys: qe,
        loadFailed: ye,
        tab: Ye,
        onTabChange: te
      } = ee;
      const {
        t: le
      } = (0, se.D)(), Qe = Ne.config.gifting, xe = null !== Qe && "gifting" === Ye, Re = Ne.config.tiers.filter((ee => "needsHyper" === Ne.tileState({
        tier: ee.tier,
        track: "hyper"
      }))).length, Le = qe.size > 0, me = (0, Qm.y)(), he = (0, Me.useRef)({
        view: Ne,
        itemsEnabled: me
      });
      he.current = {
        view: Ne,
        itemsEnabled: me
      };
      const ue = (0, Me.useCallback)((ee => {
          const {
            view: Pe,
            itemsEnabled: Ne
          } = he.current, Me = (0, vL.f)(Pe.config, ee);
          null !== Me && (0, AL.n)(Me, Pe, Ne) ? (0, CL.k)(Me, ee) : function(ee) {
            TY.b.claim(ee).catch((ee => {
              console.error("Failed to claim season pass reward", ee)
            }))
          }(ee)
        }), []),
        {
          body: He,
          pageTabs: Xe
        } = (0, Me.useContext)(aP.j);
      (0, Um.d)(He, Pe && null !== Qe && Xe, (ee => {
        te(1 === ee ? "gifting" : "pass")
      }));
      const {
        keys: de,
        shownKey: Ve
      } = Pm(!xe && !ye);
      return (0, tN.jsxs)("div", {
        className: MM()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: xe,
          SeasonPassScreenPlaceholder: Ne.placeholder
        }),
        children: [(0, tN.jsx)(GL, {
          view: Ne,
          claiming: Le
        }), Pe && null !== Qe && !Xe && (0, tN.jsx)(MQ.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: le("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: le("seasonPass:giftingTab")
          }],
          value: Ye,
          ariaLabel: le("seasonPass:title"),
          onChange: te,
          swipeable: !0
        }), xe && (0, tN.jsx)(nm, {
          seasonId: Ne.state.seasonId,
          config: Qe,
          accruing: (0, AL.k)(Ne)
        }, Ne.state.seasonId), !xe && ye && (0, tN.jsx)(Tm, {}), de.map((ee => {
          const ye = !Pe || ee !== Ve;
          return (0, tN.jsxs)(Me.Fragment, {
            children: [(0, tN.jsx)(qm, {
              view: Ne,
              claimingKeys: qe,
              hyperWaitingCount: Re,
              onClaim: ue,
              hidden: ye
            }), (0, tN.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: ye ? em : void 0,
              children: [(0, tN.jsx)(gL, {
                count: Ne.claimable.length,
                claiming: Le
              }), (0, tN.jsx)(fL.e, {
                waitingCount: Re,
                hasHyperRank: Ne.state.hasHyperRank,
                accruing: (0, AL.k)(Ne)
              })]
            })]
          }, ee)
        }))]
      })
    }
    var Gm = Ne(4615);

    function rm() {
      return (0, tN.jsx)(Gm.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var Bm = Ne(1632);

    function Cm(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Ne => (0, tN.jsxs)(tN.Fragment, {
        children: [(0, tN.jsx)("span", {
          className: Ne,
          children: ee
        }), Pe]
      })
    }

    function fm(ee) {
      return (0, he.q)((0, he.A)(ee))
    }

    function Im() {
      const {
        t: ee
      } = (0, se.D)(), {
        gameState: Pe
      } = (0, Le.m)(["gameState"]), Ne = (0, TY.f)(), Me = wQ(), qe = !!(0, te.j)("canCustomiseChar"), ye = gQ(), Ye = "inGame" === Pe, Qe = ee => () => {
        me.h.openPage(ee)
      }, xe = [{
        key: fm(He.k.SETTINGS),
        page: He.k.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: ee("general:settings"),
        name: Cm(ee("general:settings")),
        open: Qe(He.k.SETTINGS),
        Shown: null
      }];
      if (Ye && !qe || xe.push({
          key: fm(He.k.CUSTOMISATION),
          page: He.k.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: ee("general:customize"),
          name: Cm(ee("general:customize")),
          open: Qe(He.k.CUSTOMISATION),
          Shown: null
        }), le.featureFlags.useSocialFeatures && xe.push({
          key: fm(He.k.SOCIAL),
          page: He.k.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: ee("socialBar:social"),
          name: Cm(ee("socialBar:social"), (0, tN.jsx)(nQ.c, {})),
          open: () => {
            (0, ne.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), me.h.openPage(He.k.SOCIAL)
          },
          Shown: null
        }), Ne) {
        const Pe = null !== Ne.gifting;
        xe.push({
          key: fm(He.k.SEASON_PASS),
          page: He.k.SEASON_PASS,
          seasonPassTab: Pe ? "pass" : null,
          icon: "ticket-perforated",
          title: ee("seasonPass:title"),
          name: Cm(ee("seasonPass:title")),
          open: () => {
            (0, pL.d)("menuTab")
          },
          Shown: null
        }), Pe && xe.push({
          key: `${fm(He.k.SEASON_PASS)}_gifting`,
          page: He.k.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: ee("seasonPass:giftingTab"),
          name: Cm(ee("seasonPass:giftingTab")),
          open: () => {
            (0, pL.d)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (RQ) {
        const {
          Label: ee,
          Shown: Pe
        } = RQ;
        xe.push({
          key: fm(He.w),
          page: He.w,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: Pe => (0, tN.jsx)(ee, {
            nameClassName: Pe
          }),
          open: Qe(He.w),
          Shown: Pe
        })
      }
      return Me.shown && xe.push({
        key: fm(He.k.COSMETIC_SHOP),
        page: He.k.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: ee("store:title"),
        name: Cm(ee("store:title"), (0, tN.jsx)(EQ, {
          badge: Me.badge
        })),
        open: Qe(He.k.COSMETIC_SHOP),
        Shown: null
      }), ye && xe.push({
        key: fm(He.k.LOBBY_LEADERBOARD),
        page: He.k.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: TQ.i.icon,
        title: ee("general:lobby"),
        name: Cm(ee("general:lobby")),
        open: TQ.i.open,
        Shown: null
      }), xe
    }

    function im(ee) {
      let {
        entry: Pe,
        children: Ne
      } = ee;
      const {
        Shown: Me
      } = Pe;
      return null === Me ? (0, tN.jsx)(tN.Fragment, {
        children: Ne
      }) : (0, tN.jsx)(Me, {
        children: Ne
      })
    }

    function Om(ee, Pe, Ne) {
      return ee.page === Pe && (null === ee.seasonPassTab || ee.seasonPassTab === Ne)
    }
    var cm = Ne(1449);
    const am = ["full", "named", "compact", "icons"];

    function bm(ee) {
      var Pe;
      let {
        entry: Ne,
        open: Me,
        joined: qe,
        inGame: ye
      } = ee;
      const Ye = {
          ...ye ? {
            role: "button"
          } : (0, eN.jb)({
            focusOnClick: !1
          }),
          ...Bm.f
        },
        te = (0, xs.h)((ee => {
          (0, eN.eb)(ee.currentTarget), Me || Ne.open()
        }), "pointerup");
      return (0, tN.jsxs)("div", {
        ...Ye,
        ...(0, ne.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Ne.key
        }, Me),
        onPointerDown: ee => {
          Ye.onPointerDown(ee), te.onPointerDown(ee)
        },
        onPointerUp: ee => {
          Ye.onPointerUp(ee), te.onPointerUp(ee)
        },
        onClick: te.onClick,
        title: null !== (Pe = Ne.title) && void 0 !== Pe ? Pe : void 0,
        "aria-current": Me ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": Me ? "true" : void 0,
        className: MM()("MenuPageTab", {
          MenuPageTabOpen: Me,
          MenuPageTabJoined: qe
        }),
        children: [(0, tN.jsx)(PN.b, {
          name: Ne.icon,
          fixedWidth: !0
        }), Ne.name("MenuPageTabName")]
      })
    }

    function eh(ee) {
      let {
        page: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        gameState: qe
      } = (0, Le.m)(["gameState"]), ye = Im(), Ye = (0, pL.i)(), [te, le] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(null);
      ! function(ee, Pe) {
        (0, Me.useLayoutEffect)((() => {
          if (!ee || !Pe) return;
          const Ne = ee.parentElement,
            Me = () => Pe.offsetWidth <= ee.clientWidth + 1,
            qe = new ResizeObserver((() => {
              var ee;
              if ((0, cm.m)(window.innerWidth, window.innerHeight)) return void(Ne.dataset.pageTabs = "dropdown");
              let Pe = am.indexOf(null !== (ee = Ne.dataset.pageTabs) && void 0 !== ee ? ee : "");
              if (-1 === Pe && (Pe = void 0 === Ne.dataset.pageTabs ? 0 : am.length - 1, Ne.dataset.pageTabs = am[Pe]), Me()) {
                for (; Pe > 0; Pe--)
                  if (Ne.dataset.pageTabs = am[Pe - 1], !Me()) return void(Ne.dataset.pageTabs = am[Pe])
              } else {
                for (Pe++; Pe < am.length; Pe++)
                  if (Ne.dataset.pageTabs = am[Pe], Me()) return;
                Ne.dataset.pageTabs = "dropdown"
              }
            }));
          qe.observe(Ne), qe.observe(ee), qe.observe(Pe);
          for (const Pe of Ne.children)
            if (Pe !== ee) {
              qe.observe(Pe);
              for (const ee of Pe.children) qe.observe(ee)
            } return () => {
            qe.disconnect(), delete Ne.dataset.pageTabs
          }
        }), [ee, Pe])
      }(te, Qe);
      const Re = "inGame" === qe;
      return (0, tN.jsx)("div", {
        ref: le,
        className: "MenuPageTabs",
        children: (0, tN.jsx)("div", {
          ref: xe,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Ne("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: ye.map(((ee, Ne) => (0, tN.jsx)(im, {
            entry: ee,
            children: (0, tN.jsx)(bm, {
              entry: ee,
              open: Om(ee, Pe, Ye),
              joined: Ne > 0 && ye[Ne - 1].page === ee.page,
              inGame: Re
            })
          }, ee.key)))
        })
      })
    }
    var Ph = Ne(2197);

    function Nh(ee) {
      let {
        entryKey: Pe,
        onCount: Ne
      } = ee;
      return (0, Me.useEffect)((() => (Ne(Pe, 1), () => {
        Ne(Pe, -1)
      })), [Pe, Ne]), null
    }

    function Mh(ee) {
      let {
        entry: Pe,
        onTouchPick: Ne
      } = ee;
      const Me = (0, xs.h)((() => {
        Ne(Pe)
      }), "pointerup");
      return (0, tN.jsxs)("div", {
        ...Bm.f,
        onPointerDown: ee => {
          Bm.f.onPointerDown(ee), Me.onPointerDown(ee)
        },
        onPointerUp: ee => {
          Bm.f.onPointerUp(ee), Me.onPointerUp(ee)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, tN.jsx)(PN.b, {
          name: Pe.icon,
          fixedWidth: !0
        }), Pe.name("MenuPageTabsDropdownRowName")]
      })
    }

    function qh(ee) {
      var Pe, Ne;
      let {
        page: qe
      } = ee;
      const {
        t: ye
      } = (0, se.D)(), {
        gameState: Ye
      } = (0, Le.m)(["gameState"]), te = Im(), le = (0, pL.i)(), Qe = (0, Me.useRef)(null), [xe, Re] = (0, Me.useState)((() => new Map)), me = (0, Me.useCallback)(((ee, Pe) => {
        Re((Ne => {
          var Me;
          return new Map(Ne).set(ee, (null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : 0) + Pe)
        }))
      }), []);
      (0, Me.useEffect)((() => {
        const ee = Qe.current;
        return (0, Ph.b)((() => (0, Ph.u)() && (0, iM.e)(ee)))
      }), []), (0, Me.useEffect)((() => {
        const ee = Qe.current,
          Pe = new ResizeObserver((Pe => {
            let [Ne] = Pe;
            0 === Ne.contentRect.height && (0, iM.e)(ee)
          }));
        return Pe.observe(ee), () => {
          Pe.disconnect()
        }
      }), []);
      const he = te.filter((ee => null !== ee.Shown)),
        ue = te.filter((ee => {
          var Pe;
          return null === ee.Shown || (null !== (Pe = xe.get(ee.key)) && void 0 !== Pe ? Pe : 0) > 0
        })),
        He = te.find((ee => Om(ee, qe, le))),
        Xe = ee => {
          ee !== He && ((0, ne.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: ee.key
          }), ee.open())
        },
        de = ee => {
          (0, iM.e)(Qe.current), Xe(ee)
        };
      return (0, tN.jsxs)("div", {
        ref: Qe,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: ee => {
          (0, eN.eb)(ee.currentTarget)
        },
        children: [he.map((ee => (0, tN.jsx)(im, {
          entry: ee,
          children: (0, tN.jsx)(Nh, {
            entryKey: ee.key,
            onCount: me
          })
        }, ee.key))), (0, tN.jsx)(iM.d, {
          options: ue.map((ee => ({
            value: ee.key,
            label: (0, tN.jsx)(Mh, {
              entry: ee,
              onTouchPick: de
            })
          }))),
          value: null !== (Pe = null === He || void 0 === He ? void 0 : He.key) && void 0 !== Pe ? Pe : "",
          label: (0, tN.jsxs)(tN.Fragment, {
            children: [(0, tN.jsx)(PN.b, {
              name: null !== (Ne = null === He || void 0 === He ? void 0 : He.icon) && void 0 !== Ne ? Ne : "layer-group",
              fixedWidth: !0
            }), (0, tN.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === He || void 0 === He ? void 0 : He.name("MenuPageTabsDropdownName"), void 0 === He && (0, tN.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: ye("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== Ye,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: ee => {
            const Pe = ue.find((Pe => Pe.key === ee.value));
            Xe(Pe)
          }
        })]
      })
    }
    var yh = Ne(4123),
      Yh = Ne(39093),
      th = Ne(39101),
      lh = Ne(5991),
      sh = Ne(39107),
      Qh = Ne(1394);
    const xh = (0, Me.lazy)((() => Promise.all([Ne.e(155), Ne.e(264), Ne.e(265)]).then((() => Ne(42155))).then((ee => ({
      default: ee.CodeEditor
    })))));

    function Rh() {
      me.h.openPage(He.k.WORLD_CODE)
    }

    function Lh() {
      null === me.h.topDialog() ? me.h.close() : me.h.closePage(He.k.WORLD_CODE)
    }
    const mh = (0, Me.memo)((function(ee) {
        let {
          show: Pe
        } = ee;
        const {
          gameState: Ne
        } = (0, Le.m)(["gameState"]);
        return "inGame" === Ne && (0, tN.jsx)(Me.Suspense, {
          fallback: null,
          children: (0, tN.jsx)(xh, {
            show: Pe,
            onOpen: Rh,
            onClose: Lh,
            isLobbyCode: !0
          })
        })
      })),
      hh = (0, QQ.c)() ? (0, Me.lazy)((() => Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(359)]).then((() => Ne(44515))))) : null;
    let uh = null;

    function Hh() {
      return (0, QQ.c)() ? Promise.all([Ne.e(275), Ne.e(320), Ne.e(273), Ne.e(324), Ne.e(360), Ne.e(359)]).then((() => Ne(44515))).then((ee => {
        uh = ee.default
      })) : Promise.resolve()
    }
    const Xh = (0, Me.memo)((function() {
      var ee, Pe, Ne;
      const {
        t: Ye
      } = (0, se.D)(), {
        gameState: te,
        crosshairGameView: Qe,
        everythingMenuOverLoadingScreen: xe,
        worldPanelHud: Re
      } = (0, Le.m)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Xe = function() {
        const [ee, Pe] = (0, Me.useState)((() => Le.d.get("clientEscMenuOptions").legacyNavigationBar));
        return (0, ue.i)("appManagerUpdated|clientEscMenuOptions", (ee => {
          Pe(ee.legacyNavigationBar)
        })), ee
      }(), Ve = (0, me.n)(), Fe = (0, Qh.e)(Ve), Se = (0, he.x)(Fe), Ze = (0, he.m)(Fe), je = (0, he.g)(Ve), Ke = "inGame" === te, {
        userContext: ze
      } = (0, ye.d)(), We = (0, CN.usePurchasesAllowed)(), [ke, De] = (0, Me.useState)(null), Je = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        Se === He.k.CUSTOMISATION && (0, ne.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, yh.d)()
        })
      }), [Se]), (0, Me.useEffect)((() => {
        !je && Le.d.get("everythingMenuOverLoadingScreen") && Le.d.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [je]);
      const ve = Se === He.k.SHOP,
        pe = null !== (ee = uh) && void 0 !== ee ? ee : hh,
        Ae = (0, Me.useRef)(null),
        Ue = (0, Me.useCallback)((() => null !== Ae.current && (0, YL.g)(Ae.current)), []);
      (0, Me.useEffect)((() => me.h.registerStepBack(Ue)), [Ue]);
      const we = je && !Qe && null === (0, he.I)(Ve),
        Ee = !(0, le.isMobileApp)() && (0, lh.k)() && (0, IY.d)(ze.getPlayerRanks()) && (Ke || !0 !== (null === (Pe = (0, Mq.p)()) || void 0 === Pe || null === (Ne = Pe.ads) || void 0 === Ne ? void 0 : Ne.everyPage)),
        Te = Ee && we && Se !== He.k.COSMETIC_SHOP && Se !== He.k.WORLD_CODE;
      const oe = !Ke,
        ge = we && oe;
      let Ge = oe || Se === He.w ? "1" : "0.85";
      null !== Re && (Ge = "0"), (0, Me.useLayoutEffect)((() => {
        if (ge) return Le.d.set({
          menuCoversPage: !0
        }), () => {
          Le.d.set({
            menuCoversPage: !1
          })
        }
      }), [ge]), (0, th.c)("EverythingMenuShown", we), (0, th.c)("EverythingMenuCoversPage", ge);
      const re = (0, Me.useRef)(null),
        Be = we && Ke;
      (0, Yh.g)(re, Be && Ze, ".PauseMenuLeave", "leave"), (0, Yh.g)(re, Be, ".EverythingMenuBody", "menu");
      const Ce = null !== Se && !ve,
        fe = Ce && Se !== He.k.WORLD_CODE && Xe,
        [Ie, ie] = (0, Me.useState)(null),
        [Oe, ce] = (0, Me.useState)(null),
        ae = (0, Me.useMemo)((() => ({
          page: Ie,
          tabs: Oe,
          body: Ae,
          pageTabs: fe
        })), [Ie, Oe, fe]),
        [be, eP] = (0, Me.useState)(0),
        PP = be > 0;
      (0, Yh.g)(re, Be && Ce, PP ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const NP = (0, tN.jsx)("div", {
          className: "EverythingMenuBarTabs",
          ref: ce
        }),
        MP = (0, tN.jsx)("div", {
          className: MM()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== ke,
            EverythingMenuCloseButtonInBar: Ce
          }),
          onClick: function() {
            var ee;
            const Pe = Ke || null === (ee = (0, Mq.p)()) || void 0 === ee ? void 0 : ee.closeToHome;
            if (void 0 !== Pe) {
              if (Se === He.k.SETTINGS) {
                me.h.back();
                const ee = me.h.stack();
                if (ee.length > 0 && !(0, he.m)(ee)) return
              }
              Pe()
            } else me.h.back()
          },
          children: (0, tN.jsx)(eN.l, {
            className: "EverythingMenuCloseButton",
            padBack: null === ke
          })
        });
      return (0, tN.jsx)(BY.d, {
        showing: je,
        globallyUniqueKey: lQ.e,
        alwaysMountChildren: !0,
        keepsMovement: ve,
        doGameplayStartStopOnShow: Ke && Se !== He.k.WORLD_CODE,
        children: (0, tN.jsx)(fY.c, {
          className: MM()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: xe,
            EverythingMenuWorldTouchControl: "touchControls" === Re
          }),
          show: we,
          children: (0, tN.jsx)(CY.c, {
            close: () => {
              me.h.back()
            },
            escDoesExit: Se !== He.k.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== ke ? ns : void 0,
            closeOnPressBackground: ws,
            children: (0, tN.jsxs)("div", {
              className: MM()("EverythingMenu", {
                EverythingMenuWithBar: Ce && !PP,
                EverythingMenuWithAd: Te
              }),
              ref: re,
              style: {
                "--everythingMenuBodyBackgroundOpacity": Ge
              },
              children: [(null !== Se && !Ce || Ze && !Ke) && null === ke && MP, null !== Se && null !== ke && (0, qe.createPortal)(MP, ke), (0, tN.jsx)("div", {
                ref: Ae,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                "data-pad-tab-panel": !0,
                children: (0, tN.jsx)(aP.j.Provider, {
                  value: ae,
                  children: (0, tN.jsxs)(aP.d.Provider, {
                    value: eP,
                    children: [Ve.some((ee => "pause" === ee.kind)) && (0, tN.jsx)(fQ, {
                      show: Ze
                    }), (0, tN.jsx)(AY, {
                      show: Se === He.k.SETTINGS
                    }), (0, tN.jsx)(rY, {
                      show: Se === He.k.CUSTOMISATION
                    }), (0, tN.jsx)(Ms.Provider, {
                      value: De,
                      children: (0, tN.jsx)(Me.Suspense, {
                        fallback: null,
                        children: (0, tN.jsx)(is, {
                          show: ve
                        })
                      })
                    }), (0, tN.jsx)(YQ, {
                      show: Se === He.k.LOBBY_LEADERBOARD
                    }), We && (0, tN.jsx)(yL, {
                      show: Se === He.k.COSMETIC_SHOP
                    }), !We && (0, tN.jsx)(TR, {
                      show: Se === He.k.COSMETIC_SHOP
                    }), (0, tN.jsx)(DL, {
                      show: Se === He.k.SOCIAL
                    }), (0, tN.jsx)(wm, {
                      show: Se === He.k.SEASON_PASS
                    }), (0, tN.jsx)(mh, {
                      show: Se === He.k.WORLD_CODE
                    }), pe && Se === He.w && (0, tN.jsx)(Me.Suspense, {
                      fallback: null,
                      children: (0, tN.jsx)(pe, {})
                    })]
                  })
                })
              }), Ce && (0, tN.jsxs)("div", {
                className: MM()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: PP,
                  EverythingMenuBarWithPageTabs: fe
                }),
                "data-taps-while-playing": "touchControls" === Re ? "" : void 0,
                children: [(0, tN.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!PP && (0, tN.jsx)(LQ.h, {
                    place: "bar"
                  }), !fe && (0, tN.jsx)(PQ.c, {
                    page: Se
                  }), fe && (0, tN.jsx)(qh, {
                    page: Se
                  }), fe && NP, (0, tN.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: ie
                  })]
                }), !fe && NP, fe && (0, tN.jsx)(eh, {
                  page: Se
                }), (0, tN.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!Ke && (0, de.isDiscordClient)() && (0, tN.jsx)(eN.R, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, vM.v)()
                    },
                    children: Ye("settingsMenu:exitGame")
                  }), We && (0, tN.jsx)(rm, {}), null === ke && MP]
                })]
              }), (0, tN.jsx)(Me.Suspense, {
                fallback: null,
                children: (0, tN.jsx)(sh.d, {})
              }), Ee && (0, tN.jsx)(fY.c, {
                ref: Je,
                className: MM()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: ve
                }),
                show: Te,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, tN.jsx)(tL.e, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: Je
                  },
                  showing: Te,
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
  39007: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      d: () => Qe
    });
    const Me = Ne.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      qe = Ne.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      ye = Ne.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      Ye = Ne.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      te = Ne.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      le = new Map([
        [2100, Me],
        [5250, ye],
        [11e3, Ye],
        [22e3, te]
      ]);

    function se(ee) {
      return le.get(ee)
    }
    const Qe = qe
  },
  39034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => he,
      f: () => He
    });
    Ne(39039);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(1974),
      se = Ne(4609),
      Qe = Ne(1874),
      xe = Ne(4217),
      Re = Ne(5013),
      Le = Ne(3237),
      me = Ne(1411);

    function he(ee) {
      let {
        endsAt: Pe,
        className: Ne,
        children: Me
      } = ee;
      return (0, me.jsxs)(te.e, {
        level: 2,
        as: "span",
        className: ye()("NewPlayerDealClock", Ne),
        children: [(0, me.jsx)(Qe.b, {
          name: "hourglass"
        }), (0, me.jsx)(se.e, {
          toTime: Pe
        }), Me]
      })
    }

    function ue(ee) {
      let {
        offered: Pe,
        needsLogin: Ne,
        busy: Me,
        highlight: qe,
        lit: se,
        onBuy: Qe
      } = ee;
      const {
        t: he
      } = (0, Ye.D)(), {
        pack: ue
      } = Pe, He = (0, Re.g)(Pe.package), Xe = he("newPlayerDeal:split", {
        usual: ue.usualGems.toLocaleString(),
        bonus: (ue.gems - ue.usualGems).toLocaleString()
      });
      return (0, me.jsxs)(te.e, {
        level: 2,
        className: ye()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: qe
        }),
        children: [(0, me.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [se && (0, me.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, me.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, me.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, me.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, me.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, me.jsx)("img", {
            src: Le.b[Pe.tier],
            alt: "",
            draggable: !1
          }), (0, me.jsx)(te.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: he("newPlayerDeal:tag")
          })]
        }), (0, me.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, me.jsx)(xe.d, {
            className: "NewPlayerDealPackAmount",
            amount: ue.gems
          }), se && (0, me.jsx)(te.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Xe
          }), !se && (0, me.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Xe
          })]
        }), (0, me.jsx)(le.m, {
          className: "NewPlayerDealBuy",
          loading: Me,
          onClick: Qe,
          ariaLabel: he("newPlayerDeal:buyLabel", {
            amount: ue.gems.toLocaleString(),
            price: He
          }),
          children: he(Ne ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: He
          })
        })]
      })
    }

    function He(ee) {
      let {
        view: Pe,
        needsLogin: Ne,
        busy: qe,
        highlight: le,
        lit: se = !1,
        limitBelow: Qe = !0,
        onBuy: xe
      } = ee;
      const {
        t: Re
      } = (0, Ye.D)();
      return (0, me.jsxs)("div", {
        className: ye()("NewPlayerDealPacks", Pe.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Pe.packs.map(((ee, Pe) => (0, me.jsxs)(Me.Fragment, {
          children: [Pe > 0 && (0, me.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, me.jsx)("i", {})
          }), (0, me.jsx)(ue, {
            offered: ee,
            needsLogin: Ne,
            busy: qe,
            highlight: le === ee.pack.packageId,
            lit: se,
            onBuy: () => {
              xe(ee)
            }
          })]
        }, ee.pack.packageId))), Qe && (0, me.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, me.jsx)(te.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Re("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39045: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ze,
      i: () => Ke
    });
    Ne(39039);
    var Me = Ne(4697),
      qe = Ne(1993),
      ye = Ne(4682),
      Ye = Ne(4740),
      te = Ne(4811),
      le = Ne(4724),
      se = Ne(1535),
      Qe = Ne(1834),
      xe = Ne(1458),
      Re = Ne(1974),
      Le = Ne(1874),
      me = Ne(4217),
      he = Ne(4620),
      ue = Ne(4757),
      He = Ne(4590),
      Xe = Ne(4593),
      de = Ne(4598),
      Ve = Ne(1411);
    const Fe = new te.c(le.getBillingClient, le.addPurchaseRecordListener);

    function Se(ee, Pe) {
      return (null === ee || !(0, He.o)(ee)) && ((0, qe.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Pe.pack.packageId}`
      }), null !== ee && (0, He.v)(ee), (0, ue.t)() || Ze(Pe.pack.gems), !0)
    }

    function Ze(ee) {
      Qe.NotificationProvider.showCustomPopup({
        body: Pe => (0, Ve.jsx)(je, {
          gems: ee,
          close: Pe
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function je(ee) {
      let {
        gems: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, Ve.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Ve.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Ve.jsx)(Le.b, {
            name: "circle-check"
          }), (0, Ve.jsx)(me.d, {
            amount: Pe
          }), (0, Ve.jsx)("span", {
            children: Me("newPlayerDeal:added")
          })]
        }), (0, Ve.jsx)(Re.m, {
          className: "NewPlayerDealAddedOk",
          onClick: Ne,
          children: Me("general:ok")
        })]
      })
    }

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Ne
      } = (0, xe.d)(), qe = (ee, Ne) => {
        Pe(), (0, ye.c)(ee, Ne, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: te,
        notice: se,
        buy: Qe
      } = (0, Ye.e)(qe), Re = (0, le.usePageBillingEligible)(Ne), Le = (0, Xe.j)(), me = null === Le ? !Re : Le.guest && !Ne.isLoggedIn();
      return {
        purchaseUnderWay: te,
        notice: se,
        needsLogin: me,
        buyPack: function(Pe, ye) {
          (0, He.G)("new_player_deal.buy", (0, de.d)(Pe.arm, ee, ye.pack.packageId)), null === Le ? Qe(function(ee) {
            return {
              sku: ee.pack.packageId,
              tier: ee.tier,
              amount: ee.pack.gems,
              bonusPercent: 0,
              package: ee.package
            }
          }(ye), null, "newPlayerDeal", {
            followPending: !1
          }).then((ee => {
            ! function(ee, Pe, Ne) {
              const qe = (0, He.c)(Pe);
              switch (ee.kind) {
                case "completed":
                  Se(qe, Ne);
                  break;
                case "pending":
                case "blocked":
                  Fe.followForPage(ee.intentId, (() => {
                    he.premiumCurrencyWalletStore.refresh(), Se(qe, Ne)
                  }));
                  break;
                case "unknownPackage":
                  (0, He.R)(Pe, null);
                  break;
                case "failed":
                  ee.errorKey === Me.f.newPlayerDealUnavailable && (0, He.R)(Pe, null)
              }
            }(ee, Ne, ye)
          })) : me ? qe(ye.pack.packageId, null) : Se((0, He.c)(Ne), ye) && (0, ue.t)() && (0, ue.B)({
            amount: ye.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: ye.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39107: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Se,
      e: () => je,
      h: () => Ze
    });
    var Me = Ne(64),
      qe = Ne(449),
      ye = Ne(4262),
      Ye = Ne(1623),
      te = Ne(1974),
      le = Ne(1874),
      se = Ne(1535),
      Qe = Ne(23),
      xe = Ne(1389),
      Re = Ne(39109),
      Le = Ne(39111),
      me = Ne(39135);
    const he = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function ue(ee, Pe) {
      const Ne = 0 === ee.kills ? null : Pe(1 === ee.kills && ee.finalKill ? "postMatch:potgFinalKill" : he[Math.min(ee.kills, he.length - 1)]);
      if (0 === ee.beds) return null !== Ne && void 0 !== Ne ? Ne : "";
      if (null === Ne) return 1 === ee.beds ? Pe("postMatch:potgBedBreak") : Pe("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      const Me = 1 === ee.beds ? Pe("postMatch:potgBedBreakJoined") : Pe("postMatch:potgBedBreaks", {
        count: String(ee.beds)
      });
      return Pe("postMatch:potgKillsAndBeds", {
        kills: Ne,
        beds: Me
      })
    }
    var He = Ne(39142),
      Xe = Ne(1411);
    let de = null;
    const Ve = new Set;

    function Fe() {
      const ee = Ze(),
        Pe = function() {
          const [ee, Pe] = (0, Me.useState)(de);
          return (0, Me.useEffect)((() => {
            const ee = () => {
              Pe(de)
            };
            return Ve.add(ee), ee(), () => {
              Ve.delete(ee)
            }
          }), []), ee
        }(),
        Ne = (0, He.j)(),
        qe = (0, Re.b)(),
        {
          isUiHidden: ye
        } = (0, Qe.m)(["isUiHidden"]);
      return null === ee || Pe === ee.key || Ne || qe || ye ? null : ee
    }

    function Se() {
      const ee = Fe(),
        Pe = function() {
          const {
            isTouchScreen: ee,
            menuStack: Pe
          } = (0, Qe.m)(["isTouchScreen", "menuStack"]);
          return !ee && (0, xe.g)(Pe) && !(0, xe.j)(Pe, qe.k.SHOP) && !(0, xe.j)(Pe, qe.k.WORLD_CODE)
        }(),
        {
          crosshairGameView: Ne
        } = (0, Qe.m)(["crosshairGameView"]);
      return null === ee || !Pe || Ne ? null : (0, Xe.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Xe.jsx)(je, {
          offer: ee,
          close: () => {
            ! function(ee) {
              de = ee;
              for (const Pe of Ve) Pe()
            }(ee.key)
          }
        })
      })
    }

    function Ze() {
      const ee = (0, ye.j)("matchReplay");
      return null !== ee && (0, Le.e)(ee.key) ? null : ee
    }

    function je(ee) {
      let {
        offer: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, Xe.jsxs)(Ye.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Pe.play && (0, Xe.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Xe.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Me("postMatch:playOfTheGame", {
              name: Pe.play.name
            })
          }), (0, Xe.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: ue(Pe.play, Me)
          })]
        }), (0, Xe.jsxs)(te.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ee, Ne;
            (0, Le.k)(Pe.key, null !== (ee = null === (Ne = Pe.play) || void 0 === Ne ? void 0 : Ne.playerEntityId) && void 0 !== ee ? ee : null).catch(me.f)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Xe.jsx)(le.b, {
            name: "play"
          }), " ", null !== Pe.play ? Me("postMatch:watch") : Me("postMatch:watchMatch")]
        }), void 0 !== Ne && (0, Xe.jsx)(te.l, {
          className: "MatchReplayCardClose",
          onClick: Ne,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38733: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1609),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(38740),
      le = Ne(1458),
      se = Ne(1974),
      Qe = Ne(2327),
      xe = Ne(1874),
      Re = Ne(1411);

    function Le(ee) {
      var Pe;
      let {
        onRenamed: Ne,
        passEscape: Le = !1,
        autoFocus: me = !1
      } = ee;
      const {
        t: he
      } = (0, ye.D)(), {
        userContext: ue
      } = (0, le.d)(), [He, Xe] = (0, Me.useState)(null !== (Pe = ue.getPlayerName()) && void 0 !== Pe ? Pe : ""), [de, Ve] = (0, Me.useState)(null), [Fe, Se] = (0, Me.useState)(!1), Ze = (0, Me.useRef)(null), je = (0, Me.useRef)(Ne);
      je.current = Ne;
      const Ke = (0, Me.useRef)(!0);

      function ze(ee) {
        ee !== He && ((0, qe.m)(ee) ? (ee = (0, qe.o)(ee), Ve(he("homePage:nameCharacters"))) : Ve(null), Ze.current && (Ze.current.value = ee), Xe(ee))
      }
      return (0, Me.useEffect)((() => (Ke.current = !0, () => {
        Ke.current = !1
      })), []), (0, Me.useEffect)((() => {
        var ee;
        Xe(null !== (ee = ue.getPlayerName()) && void 0 !== ee ? ee : "")
      }), [ue]), (0, Me.useEffect)((() => {
        var ee;
        me && (null === (ee = Ze.current) || void 0 === ee || ee.focus())
      }), []), (0, Re.jsxs)(Re.Fragment, {
        children: [(0, Re.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Re.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [Ye.featureFlags.canChangeName && (0, Re.jsx)(Qe.b, {
              className: "EnterName",
              placeholderText: he("homePage:enterName"),
              maxLength: qe.h,
              defaultValue: He,
              onValueChange: ee => {
                ze(ee)
              },
              forcedText: Fe || !Ye.featureFlags.canChangeName ? He : null,
              blurOnEnter: !0,
              passEscape: Le,
              domRef: Ze
            }), (0, Re.jsx)(se.e, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                ze((0, qe.e)())
              },
              children: (0, Re.jsx)(xe.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !Ye.featureFlags.canChangeName && (0, Re.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, qe.d)(He, !Ye.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Re.jsx)(se.e, {
            className: "ChooseNameButton",
            disabled: Fe || He === ue.getPlayerName(),
            onClick: () => {
              He.length < qe.j ? Ve(he("homePage:changeNameMinLengthError", {
                length: qe.j
              })) : He.length > qe.h ? Ve(he("homePage:changeNameMaxLengthError", {
                length: qe.h
              })) : (Se(!0), Ve(null), (0, te.j)(ue, He).then((ee => {
                var Pe;
                "changed" === ee.outcome && (null === (Pe = je.current) || void 0 === Pe || Pe.call(je, ee.name));
                Ke.current && (Se(!1), "taken" === ee.outcome ? Ve(he("homePage:nameTaken")) : "refused" === ee.outcome ? Ve(ee.message) : "failed" === ee.outcome && Ve(he((0, te.g)(ee.failure))))
              })))
            },
            children: he("general:choose")
          })]
        }), de && (0, Re.jsx)("div", {
          className: "ChooseAccNameError",
          children: de
        })]
      })
    }
  },
  38911: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re
    });
    var Me = Ne(1623),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1993),
      te = Ne(1989),
      le = Ne(2842),
      se = Ne(2610),
      Qe = Ne(1411);

    function xe(ee) {
      return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
        ...ee,
        style: {
          ...ee.style,
          colour: void 0,
          color: void 0
        }
      } : ee)) : ee
    }

    function Re(ee) {
      var Pe, Ne;
      let {
        title: qe,
        buttonText: Re,
        onClick: Le,
        analyticsClick: me,
        touchPressOn: he,
        compact: ue = !1
      } = ee;
      return (0, Qe.jsxs)(Me.e, {
        level: 2,
        className: ye()("ShopHyperOffer", {
          Compact: ue
        }),
        "data-pad-focusable": !0,
        ...(0, Ye.getAnalyticsClickAttributes)(me),
        ...he ? (0, te.h)(Le, he) : {
          onClick: Le
        },
        children: [(0, Qe.jsx)(le.b, {
          className: "ShopHyperOfferLogo"
        }), (0, Qe.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Qe.jsx)(se.b, {
            text: null !== (Pe = xe(qe)) && void 0 !== Pe ? Pe : ""
          })
        }), !ue && void 0 !== Re && (0, Qe.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Qe.jsx)(se.b, {
            text: null !== (Ne = xe(Re)) && void 0 !== Ne ? Ne : ""
          })
        })]
      })
    }
  },
  38726: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      f: () => Qe
    });
    var Me = Ne(1535),
      qe = Ne(99),
      ye = Ne(7303),
      Ye = Ne(1458),
      te = Ne(1974),
      le = Ne(1874),
      se = Ne(1411);

    function Qe(ee) {
      return qe.featureFlags.useLogin && (null !== ee.loggedInInfo || ee.isLoggedIn())
    }

    function xe(ee) {
      let {
        className: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Me.D)(), {
        userContext: qe
      } = (0, Ye.d)();
      return Qe(qe) ? (0, se.jsxs)(te.R, {
        onClick: () => {
          (0, ye.f)(qe.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: qe.type
        },
        className: Pe,
        children: [(0, se.jsx)(le.b, {
          name: "right-from-bracket"
        }), Ne("auth:signOut")]
      }) : null
    }
  },
  38744: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7151),
      Ye = Ne(1535),
      te = Ne(1874),
      le = Ne(1974),
      se = Ne(2006),
      Qe = Ne(1834),
      xe = Ne(4421),
      Re = Ne(1623),
      Le = Ne(1411);
    const me = {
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

    function he(ee) {
      let {
        platform: Pe
      } = ee;
      const Ne = "youtube" === Pe;
      return (0, Le.jsxs)("span", {
        className: qe()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Ne
        }),
        children: [Ne && (0, Le.jsx)(xe.c, {
          variant: "white"
        }), !Ne && (0, Le.jsx)(te.b, {
          name: me[Pe].icon,
          kit: "brands"
        })]
      })
    }

    function ue(ee) {
      let {
        platform: Pe,
        link: Ne,
        editable: Me,
        userContext: qe,
        onLinksUpdated: xe
      } = ee;
      const {
        t: ue
      } = (0, Ye.D)(), He = me[Pe];
      if (!Ne && !Me) return null;

      function Xe() {
        var ee;
        if (!qe || !xe) return;
        Qe.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: He.name
            }
          },
          prefixText: ye.w[Pe],
          placeholderText: "playBloxd",
          initialValue: null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.handle) && void 0 !== ee ? ee : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Ne ? "general:remove" : void 0
        }).getResult().then((async ee => {
          if ("notificationTornDown" !== ee && null !== ee) try {
            "submit" === ee.type ? await se.c.setSocialLink(qe, Pe, ee.value) : await se.c.clearSocialLink(qe, Pe), xe()
          } catch (Ne) {
            console.error("Failed to update social link", Ne), Qe.NotificationProvider.showAlertPopup({
              title: Ne.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Ne) {
        const ee = `@${Ne.handle}`;
        return (0, Le.jsxs)(Re.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": He.color
          },
          href: Ne.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Le.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Le.jsx)(he, {
              platform: Pe
            }), (0, Le.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Le.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ee
              })
            })]
          }), Me && (0, Le.jsx)(Re.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, le.jb)({
              stopPropagation: !0
            }),
            onClick: ee => {
              ee.stopPropagation(), ee.preventDefault(), Xe()
            },
            children: (0, Le.jsx)(te.b, {
              name: "pen-to-square"
            })
          }), !Me && (0, Le.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Le.jsx)(te.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Le.jsxs)(Re.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": He.color
        },
        ...(0, le.jb)(),
        onClick: () => {
          Xe()
        },
        children: [(0, Le.jsx)(he, {
          platform: Pe
        }), (0, Le.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Le.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: He.name
          }), (0, Le.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ue("homePage:profileSocialLinkAdd")
          })]
        }), (0, Le.jsx)(Re.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Le.jsx)(te.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function He(ee) {
      let {
        socialLinks: Pe,
        editable: Ne = !1,
        userContext: Me,
        onLinksUpdated: qe
      } = ee;
      if (!Ne && 0 === Pe.length) return null;
      const Ye = new Map(Pe.map((ee => [ee.platform, ee]))),
        te = Ne ? ye.s : Pe.map((ee => ee.platform));
      return (0, Le.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Le.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: te.map((ee => (0, Le.jsx)(ue, {
            platform: ee,
            link: Ye.get(ee),
            editable: Ne,
            userContext: Me,
            onLinksUpdated: qe
          }, ee)))
        })
      })
    }
  },
  39005: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(1411);

    function qe(ee) {
      let {
        title: Pe
      } = ee;
      return (0, Me.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Me.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Pe
        })
      })
    }
  },
  38367: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      prefetchStoreOffers: () => Ye
    });
    var Me = Ne(23),
      qe = Ne(4720),
      ye = Ne(10087);

    function Ye() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === Me.d.get("gameState");
      (0, qe.m)(), ee && (0, ye.d)()
    }
  },
  38944: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1411);

    function Ye(ee) {
      let {
        owned: Pe,
        total: Ne
      } = ee;
      return Ne <= 1 ? null : (0, ye.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Ne
        }, ((ee, Ne) => (0, ye.jsx)("span", {
          className: qe()("TierPip", {
            Filled: Ne < Pe
          })
        }, Ne)))
      })
    }
  },
  39101: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(64);

    function qe(ee, Pe) {
      (0, Me.useLayoutEffect)((() => {
        if (!Pe) return;
        const Ne = document.documentElement.classList;
        return Ne.add(ee), () => {
          Ne.remove(ee)
        }
      }), [ee, Pe])
    }
  },
  38957: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = (0, Ne(1906).e)((ee => ee.PadLobbyShortcuts))
  },
  38947: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Re,
      C: () => le,
      D: () => Qe,
      E: () => Xe,
      e: () => ye,
      i: () => qe,
      j: () => te,
      k: () => xe,
      l: () => se,
      m: () => Ye,
      q: () => he,
      u: () => ue,
      v: () => de,
      w: () => Le
    });
    var Me = Ne(459);
    const qe = "bedwarsHud:",
      ye = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Ye(ee) {
      if ("" !== ee) return {
        "--team": (0, Me.V)(ee),
        "--teamText": (0, Me.W)(ee)
      }
    }

    function te(ee) {
      return `${(0,Me.R)(ee)} Bed`
    }

    function le(ee) {
      const Pe = /^_?(\w+) Bed$/.exec(ee);
      return Pe ? (0, Me.F)(Pe[1]) : null
    }

    function se(ee, Pe) {
      return ee(`${qe}team_${Pe}`)
    }

    function Qe(ee, Pe) {
      return [...ee.filter((ee => {
        let [Ne] = ee;
        return Ne === Pe
      })), ...ee.filter((ee => {
        let [Ne] = ee;
        return Ne !== Pe
      }))]
    }

    function xe(ee, Pe) {
      return ee(`${qe}phase_${Pe}`)
    }

    function Re(ee) {
      switch (ee) {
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

    function Le(ee) {
      return "slowerRespawns" === ee ? "hourglass" : "shield-halved"
    }
    const me = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function he(ee, Pe, Ne) {
      return me.has(Pe) ? ee(`${qe}upgrade_${Pe}`, {
        level: (0, Me.H)(Ne)
      }) : ee("alarm" === Pe && Ne >= 2 ? `${qe}upgrade_recallAlarm` : `${qe}upgrade_${Pe}`)
    }

    function ue(ee) {
      return ee.chest ? null : ye.map((Pe => {
        let Ne = 0;
        for (const qe of ee.player) {
          var Me;
          if ((null === qe || void 0 === qe ? void 0 : qe.name) === Pe) Ne += null !== (Me = qe.amount) && void 0 !== Me ? Me : 1
        }
        return Ne
      })).join(",")
    }

    function He(ee) {
      return ee.split(",").map(Number)
    }

    function Xe(ee, Pe) {
      const Ne = null === Pe ? void 0 : He(Pe);
      return Object.fromEntries(ye.map(((Pe, Me) => {
        var qe;
        const ye = ee[Pe],
          Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.amount) && void 0 !== qe ? qe : 0,
          te = null === ye || void 0 === ye ? void 0 : ye.inventoryAmount;
        return [Pe, Ne && void 0 !== te ? Math.max(0, Ye + Ne[Me] - te) : Ye]
      })))
    }

    function de(ee, Pe) {
      const Ne = He(Pe);
      return ye.every(((Pe, Me) => {
        var qe;
        return (null === (qe = ee[Pe]) || void 0 === qe ? void 0 : qe.inventoryAmount) === Ne[Me]
      }))
    }
  },
  38815: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return ee && !Pe
    }
    Ne.d(Pe, {
      d: () => Me
    })
  },
  38740: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Xe,
      g: () => se,
      j: () => he,
      m: () => me
    });
    var Me = Ne(742),
      qe = Ne(1609),
      ye = Ne(1541),
      Ye = Ne(1464),
      te = Ne(2393);
    const le = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function se(ee) {
      return le[ee]
    }

    function Qe(ee) {
      return (0, te.d)(ee) ? "outdated" : ee instanceof Me.b ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function xe(ee, Pe, Ne) {
      return (0, Ye.postJsonWithMetricsCookiesAndJsonResponse)(`${ye.clientSideServerUrls.indexUrl}${Pe}`, Ne, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Pe, ee), {
        outcome: "failed",
        failure: Qe(ee)
      })))
    }

    function Re(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function Le(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function me(ee) {
      const Pe = await xe(ee, "/index/name/random", {});
      return Re(Pe) ? Pe : "err" in Pe ? Le(Pe.err) : (ee.setPlayerName(Pe.name), {
        outcome: "changed",
        name: Pe.name
      })
    }
    async function he(ee, Pe) {
      const Ne = await xe(ee, "/index/name/update", {
        name: Pe
      });
      return Re(Ne) ? Ne : "err" in Ne ? Le(Ne.err) : Ne.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Pe), {
        outcome: "changed",
        name: Pe
      })
    }

    function ue(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Me = 1 === Pe ? 1 : 10 ** (Pe - 1),
        ye = String(Me + Math.floor(Ne() * (10 ** Pe - Me)));
      return `${ee.slice(0,qe.h-Pe)}${ye}`
    }
    const He = [1, 2, 3, 4];
    async function Xe(ee, Pe) {
      const Ne = await he(ee, Pe);
      if ("taken" !== Ne.outcome) return Ne;
      for (const Me of He) {
        const Ne = ue(Pe, Me),
          qe = await he(ee, Ne);
        if ("taken" !== qe.outcome) return qe
      }
      return {
        outcome: "taken"
      }
    }
  },
  38832: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      f: () => ye,
      g: () => Ye
    });
    var Me = Ne(38650);
    let qe = null;

    function ye(ee) {
      qe = null === ee ? null : {
        ...ee
      }
    }

    function Ye(ee) {
      return null === qe ? ee : {
        horizontal: Math.min(ee.horizontal, qe.horizontal),
        vertical: Math.min(ee.vertical, qe.vertical)
      }
    }

    function te(ee) {
      const [Pe, Ne] = (0, Me.c)(ee);
      return null === qe ? [Pe, Ne] : [Math.max(ee[0], Math.min(Pe, qe.horizontal)), Math.max(ee[1], Math.min(Ne, qe.vertical))]
    }
  },
  38824: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      d: () => le
    });
    var Me = Ne(23);
    const qe = 24,
      ye = "farNametags",
      Ye = 1e5;

    function te() {
      var ee;
      return null === (ee = Me.d.get("showDistantNametags")) || void 0 === ee || ee
    }

    function le() {
      var ee;
      return null !== (ee = function() {
        const ee = new URLSearchParams(window.location.search).get(ye),
          Pe = null === ee || "" === ee ? NaN : Number(ee);
        return Number.isFinite(Pe) && Pe >= 0 ? Math.min(Pe, Ye) : null
      }()) && void 0 !== ee ? ee : te() ? 0 : qe
    }
  },
  38841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      e: () => Qe,
      i: () => se
    });
    var Me = Ne(961),
      qe = Ne(99),
      ye = Ne(815),
      Ye = Ne(1053);
    const te = new Set;

    function le() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : te;
      if (Ye.d) return;
      const Pe = (0, qe.pageOperatingSystem)();
      if ("android" !== Pe && "windows" !== Pe) return;
      if ("windows" === Pe) {
        if ((0, Ye.b)("webgl_default")) return;
        return ee => "qualcomm" === (0, qe.normaliseGpuVendor)((0, ye.d)(ee).vendor)
      }
      const Ne = (0, Me.s)();
      return null !== Ne && ee.has(Ne) ? ee => (0, Me.o)((0, ye.d)(ee).vendor, Ne) : void 0
    }

    function se(ee, Pe) {
      return "override" === ee ? () => !0 : Pe()
    }
    async function Qe() {
      try {
        const ee = le(),
          Pe = navigator.gpu;
        if (void 0 === ee || void 0 === Pe) return !1;
        const Ne = await (0, ye.n)(Pe, {
          seed: !1,
          compatibility: ee
        });
        return "string" !== typeof Ne && Ne.compatibility && !(0, ye.j)(Ne.adapter)
      } catch (ee) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ee), !1
      }
    }
  },
  38953: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => Ye
    });
    const Me = [{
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

    function qe(ee) {
      let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ee) {
        if (!Number.isFinite(ee)) return "0";
        if (Math.abs(ee) < 100) {
          const Pe = ee < 0 ? "-" : "",
            Ne = Math.abs(ee);
          return Ne >= 10 ? `${Pe}${Ne.toFixed(1).replace(/\.0$/,"")}` : `${Pe}${Ne.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Pe = BigInt(Math.floor(ee))
      } else Pe = ee;
      const qe = Pe < 0n ? -Pe : Pe,
        ye = Pe < 0n ? "-" : "",
        Ye = qe.toString();
      if (Ye.length <= Ne) return `${ye}${Ye}`;
      const te = 3 * Math.floor((Ye.length - 1) / 3);
      if (te < 3) return `${ye}${Ye}`;
      if (te > 3 * Me.length) {
        const ee = Ye[0],
          Pe = Ye.slice(1, 3).replace(/0+$/, "");
        return `${ye}${Pe?`${ee}.${Pe}`:ee}e${Ye.length-1}`
      }
      const {
        threshold: le,
        suffix: se
      } = Me[Me.length - te / 3], Qe = qe / le, xe = Number(1000n * (qe % le) / le), Re = Number(Qe) + xe / 1e3;
      let Le;
      return Le = Re >= 100 ? Math.floor(Re).toString() : Re >= 10 ? Re.toFixed(1).replace(/\.0$/, "") : Re.toFixed(2).replace(/\.?0+$/, ""), `${ye}${Le}${se}`
    }
    const ye = Me.map((ee => {
      let {
        threshold: Pe,
        suffix: Ne
      } = ee;
      return {
        threshold: Number(Pe),
        suffix: Ne
      }
    })).filter((ee => {
      let {
        threshold: Pe
      } = ee;
      return Number.isFinite(Pe)
    }));

    function Ye(ee) {
      const Pe = Math.abs(ee),
        Ne = ee < 0 ? "-" : "";
      for (const {
          threshold: Me,
          suffix: qe
        }
        of ye)
        if (Pe >= Me) {
          const ee = Pe / Me;
          if (ee >= 1e3) return `${Ne}${Pe.toExponential(2).replace("e+","e")}`;
          let ye;
          return ye = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${Ne}${ye}${qe}`
        } return `${Ne}${Pe}`
    }
  },
  38650: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(923);

    function qe(ee) {
      return [Math.max(Me.d.maxChunkHorizAddDistance, ee[0]), Math.max(Me.d.maxChunkVertAddDistance, ee[1])]
    }
  },
  39051: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = 10
  },
  38665: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      e: () => qe,
      f: () => te,
      j: () => ye,
      k: () => Ye
    });
    const Me = 4194304,
      qe = 16777216,
      ye = 25,
      Ye = 4096,
      te = 8192
  },
  38656: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => le,
      g: () => qe,
      k: () => te,
      m: () => Ye,
      o: () => Qe,
      r: () => se,
      v: () => xe
    });
    var Me = Ne(38665);
    const qe = "/v1/part",
      ye = "/v1/finish",
      Ye = "/v1/release",
      te = "/v1/relay",
      le = Me.b,
      se = 6e4,
      Qe = 15e3;

    function xe(ee) {
      return Math.ceil(ee / 16384 * 1e3)
    }
  },
  39039: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);