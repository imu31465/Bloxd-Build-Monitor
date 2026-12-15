export const id = 363;
export const ids = [363];
export const modules = {
  55414: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => kk
    });
    var kD = FD(55423),
      sD = FD(55479),
      UD = FD(55487),
      xD = FD(66),
      dD = FD(84),
      uD = FD(55508),
      pD = FD(55517),
      zD = FD(7511),
      jD = FD(55524),
      tD = FD(2677),
      eD = FD(55527),
      yD = FD(55543),
      hD = FD.n(yD),
      rD = FD(55494),
      GD = FD(55502),
      BD = FD(1875),
      LD = FD(42277),
      SD = FD(757),
      fD = FD(4147),
      nD = FD(41328),
      qD = FD(1855),
      ID = FD(723),
      cD = FD(1490),
      CD = FD(55589),
      ZD = FD(55429),
      VD = FD(55436),
      bD = FD(2711),
      TD = FD(3368),
      iD = FD(22),
      mD = FD(1393),
      KD = FD(42362);
    const ED = 1e4,
      YD = 250,
      MD = 250;
    var ND = FD(55459);
    const aD = 50,
      RD = 100;
    const HD = 2e3,
      oD = ZD.C.define(),
      gD = ZD.C.define(),
      vD = ZD.C.define();
    class PD extends VD.n {
      constructor(DD, JD, FD) {
        super(), this.colour = DD, this.playerName = JD, this.showName = FD
      }
      toDOM() {
        const DD = document.createElement("span");
        DD.className = "cm-remote-cursor-wrapper", DD.style.borderLeftColor = this.colour;
        const JD = document.createElement("span");
        if (JD.className = "cm-remote-cursor", JD.style.borderLeftColor = this.colour, DD.appendChild(JD), this.showName) {
          const JD = document.createElement("span");
          JD.className = "cm-remote-cursor-name", JD.style.backgroundColor = this.colour, JD.textContent = this.playerName, DD.appendChild(JD)
        }
        return DD
      }
      eq(DD) {
        return this.colour === DD.colour && this.playerName === DD.playerName && this.showName === DD.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function lD(DD, JD) {
      const FD = [],
        kD = [];
      for (const [, xD] of DD) {
        const DD = JD - xD.lastMoved < HD;
        if (FD.push({
            pos: xD.head,
            decoration: VD.d.widget({
              widget: new PD(xD.colour, xD.playerName, DD),
              side: 1
            })
          }), xD.anchor !== xD.head) {
          const DD = Math.min(xD.anchor, xD.head),
            JD = Math.max(xD.anchor, xD.head);
          kD.push({
            from: DD,
            to: JD,
            decoration: VD.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${xD.colour}33`
              }
            })
          })
        }
      }
      const sD = new ZD.u,
        UD = [];
      for (const xD of FD) UD.push({
        bias: 1,
        deco: xD.decoration,
        from: xD.pos,
        to: xD.pos
      });
      for (const xD of kD) UD.push({
        bias: 0,
        deco: xD.decoration,
        from: xD.from,
        to: xD.to
      });
      UD.sort(((DD, JD) => DD.from - JD.from || DD.deco.startSide - JD.deco.startSide || DD.bias - JD.bias));
      for (const xD of UD) sD.add(xD.from, xD.to, xD.deco);
      return sD.finish()
    }
    const OD = ZD.G.define({
      create: () => ({
        cursors: new Map,
        wD: VD.d.none
      }),
      update(DD, JD) {
        let FD = DD.cursors,
          kD = !1;
        if (JD.docChanged) {
          const DD = new Map;
          for (const [kD, sD] of FD) DD.set(kD, {
            ...sD,
            anchor: JD.changes.mapPos(sD.anchor, 1),
            head: JD.changes.mapPos(sD.head, 1)
          });
          FD = DD, kD = !0
        }
        for (const sD of JD.effects)
          if (sD.is(oD)) {
            if (!Number.isInteger(sD.value.anchor) || !Number.isInteger(sD.value.head)) {
              console.warn(`Code Editor: ignored player ${sD.value.playerId}'s cursor at ${sD.value.anchor}-${sD.value.head}`);
              continue
            }
            const UD = JD.state.doc.length,
              xD = {
                ...sD.value,
                anchor: Math.min(sD.value.anchor, UD),
                head: Math.min(sD.value.head, UD)
              };
            FD === DD.cursors && (FD = new Map(FD)), FD.set(xD.playerId, xD), kD = !0
          } else sD.is(gD) ? FD.has(sD.value) && (FD === DD.cursors && (FD = new Map(FD)), FD.delete(sD.value), kD = !0) : sD.is(vD) && (kD = !0);
        return kD ? {
          cursors: FD,
          wD: lD(FD, Date.now())
        } : DD
      },
      provide: DD => VD.h.wD.from(DD, (DD => DD.wD))
    });
    const QD = ZD.C.define(),
      XD = VD.d.mark({
        class: "CodeInsertFlash"
      }),
      wD = ZD.G.define({
        create: () => VD.d.none,
        update(DD, JD) {
          let FD = DD.map(JD.changes);
          for (const kD of JD.effects) kD.is(QD) && (FD = kD.value ? VD.d.set(XD.range(kD.value.from, kD.value.to)) : VD.d.none);
          return FD
        },
        provide: DD => VD.h.wD.from(DD)
      }),
      WD = ZD.G.define({
        create: () => !1,
        update: (DD, JD) => DD || void 0 !== JD.annotation(ZD.J.userEvent) && !JD.annotation(ZD.J.remote)
      }),
      AD = [wD, WD];

    function DJ(DD) {
      return DD.field(WD)
    }
    const JJ = ZD.C.define(),
      FJ = ["CodeLineFlash", "CodeLineFlashAgain"].map((DD => VD.d.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${DD} 1500ms ease-out`
        }
      }))),
      kJ = [ZD.G.define({
        create: () => VD.d.none,
        update(DD, JD) {
          let FD = DD.map(JD.changes);
          for (const kD of JD.effects)
            if (kD.is(JJ)) {
              const DD = FJ[FD.iter().value === FJ[0] ? 1 : 0];
              FD = null === kD.value ? VD.d.none : VD.d.set(DD.range(kD.value))
            } return FD
        },
        provide: DD => VD.h.wD.from(DD)
      }), VD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.timer = void 0
        }
        update(DD) {
          DD.transactions.some((DD => DD.effects.some((DD => DD.is(JJ) && null !== DD.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: JJ.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      sJ = 3e4;

    function UJ(DD, JD) {
      const FD = (0, xD.useRef)(null);
      (0, xD.useEffect)((() => {
        var DD;
        (null === (DD = FD.current) || void 0 === DD ? void 0 : DD.path) !== JD && (FD.current = null)
      }), [JD]);
      const kD = DD => {
        var kD;
        const sD = FD.current;
        if (null === DD || void 0 === DD || !DD.dom.isConnected || !sD || sD.path !== JD) return;
        FD.current = null;
        const {
          ej: xD
        } = sD;
        if (xD && null !== xD.text && performance.now() - xD.at < sJ) {
          const JD = function(DD, JD) {
            if (DD === JD) return null;
            const FD = Math.min(DD.length, JD.length);
            let kD = 0;
            for (; kD < FD && DD[kD] === JD[kD];) kD++;
            let sD = 0;
            for (; sD < FD - kD && DD[DD.length - 1 - sD] === JD[JD.length - 1 - sD];) sD++;
            return {
              from: kD,
              to: DD.length - sD,
              insert: JD.slice(kD, JD.length - sD)
            }
          }(DD.state.doc.toString(), xD.text);
          null !== JD && DD.dispatch({
            changes: JD,
            userEvent: xD.placed ? "input" : void 0
          })
        }
        const {
          doc: dD
        } = DD.state, uD = dD.line(Math.min(Math.max(sD.line, 1), dD.lines)), pD = uD.from + Math.min(null !== (kD = sD.column) && void 0 !== kD ? kD : 0, uD.length), zD = [UD.d.scrollIntoView(pD, {
          y: "center"
        }), ...xD ? [] : [JJ.of(uD.from)]];
        DD.dispatch({
          selection: {
            anchor: pD
          },
          effects: zD,
          userEvent: null !== xD && void 0 !== xD && xD.placed ? "select" : void 0
        }), !1 !== (null === xD || void 0 === xD ? void 0 : xD.focused) && DD.focus()
      };
      return (0, qD.f)("CodeEditorGoToLine", (JD => {
        FD.current = JD, kD(DD.current)
      })), (0, qD.f)("CodeEditorKeepEdits", (() => {
        const kD = DD.current;
        if (null === kD || !kD.dom.isConnected || null === JD) return;
        const {
          doc: sD,
          selection: UD
        } = kD.state, {
          head: xD
        } = UD.main, dD = sD.lineAt(xD), uD = {
          text: (0, CD.k)(kD.state).length > 0 ? sD.toString() : null,
          at: performance.now(),
          focused: kD.hasFocus,
          placed: DJ(kD.state)
        };
        FD.current = {
          path: JD,
          line: dD.number,
          column: xD - dD.from,
          ej: uD
        }
      })), DD => {
        var sD;
        const UD = FD.current;
        !1 === (null === UD || void 0 === UD || null === (sD = UD.ej) || void 0 === sD ? void 0 : sD.focused) && UD.path === JD || DD.focus(), kD(DD)
      }
    }
    var xJ = FD(5199),
      dJ = FD(1447);

    function uJ(DD, JD) {
      const {
        t: FD
      } = (0, dJ.I)();
      (0, qD.f)("CodeEditorInsertText", (kD => {
        let {
          text: sD,
          focus: UD
        } = kD;
        const xD = DD.current,
          dD = null !== xD && void 0 !== xD && xD.dom.isConnected ? function(DD, JD) {
            if (!DJ(DD)) return null;
            const {
              from: FD,
              to: kD
            } = DD.selection.main, sD = FD + JD.length;
            return {
              changes: {
                from: FD,
                to: kD,
                insert: JD
              },
              selection: {
                anchor: sD
              },
              effects: [VD.h.scrollIntoView(sD, {
                y: "center"
              }), QD.of({
                from: FD,
                to: sD
              })],
              userEvent: "input"
            }
          }(xD.state, sD) : null;
        null !== xD && null !== dD ? (xD.dispatch(dD), UD && xD.focus(), setTimeout((() => {
          xD.dom.isConnected && xD.dispatch({
            effects: QD.of(null)
          })
        }), 1500)) : (0, xJ.j)(sD).then((() => {
          JD({
            message: FD("codeEditorWorld:pickCopied", {
              coords: sD
            }),
            type: "success"
          })
        }), (DD => {
          console.error("Pick could not copy the coordinates", DD), JD({
            message: FD("codeEditorWorld:pickPlaceCursor", {
              coords: sD
            }),
            type: "warning"
          })
        }))
      }))
    }
    var pJ = FD(42360);

    function zJ(DD, JD) {
      var FD;
      if ("ExportDeclaration" === DD.name) {
        var kD;
        const FD = null !== (kD = DD.getChild("FunctionDeclaration")) && void 0 !== kD ? kD : DD.getChild("VariableDeclaration");
        return FD ? zJ(FD, JD) : []
      }
      if ("FunctionDeclaration" === DD.name || "VariableDeclaration" === DD.name) return DD.getChildren("VariableDefinition");
      const sD = "ExpressionStatement" === DD.name ? null === (FD = DD.getChild("AssignmentExpression")) || void 0 === FD ? void 0 : FD.firstChild : null;
      return "VariableName" === (null === sD || void 0 === sD ? void 0 : sD.name) ? [sD] : "MemberExpression" === (null === sD || void 0 === sD ? void 0 : sD.name) && "globalThis." === JD(sD.from, sD.from + 11) && sD.lastChild ? [sD.lastChild] : []
    }
    var jJ = FD(42268);
    const tJ = 3e3;

    function eJ(DD) {
      return DD >= 10 ? 5 * Math.round(DD / 5) : Math.max(1, Math.round(DD))
    }

    function yJ(DD) {
      return DD < 10 ? Math.round(10 * DD) / 10 : DD < 1e3 ? Math.round(DD) : 100 * Math.round(DD / 100)
    }

    function hJ(DD) {
      const JD = Math.floor(DD / 1e3);
      return JD < 60 ? {
        unit: "s",
        count: JD
      } : {
        unit: "min",
        count: Math.floor(JD / 60)
      }
    }
    var rJ = FD(9265),
      GJ = FD(1495);

    function BJ(DD, JD) {
      return (0, dJ.B)(GJ.g.get().getCurrentLanguageCode(), DD, JD)
    }

    function LJ() {
      return GJ.g.get().getCurrentLanguageCode() === GJ.e.ENGLISH ? rJ.p : new Map
    }

    function SJ(DD, JD) {
      let {
        agoMs: FD
      } = DD;
      if (null === FD || FD < 1e3) return JD("codeEditorWhatRan:justNow");
      const {
        unit: kD,
        count: sD
      } = hJ(FD);
      return JD("s" === kD ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(sD)
      })
    }

    function fJ(DD, JD) {
      let {
        errors: FD
      } = DD;
      return 1 === FD ? JD("codeEditorConsole:activityErrorsOne") : JD("codeEditorConsole:activityErrors", {
        count: String(FD)
      })
    }

    function nJ(DD, JD) {
      let {
        ms: FD
      } = DD;
      const kD = yJ(FD);
      return kD < 1e3 ? JD("codeEditorWhatRan:msTotal", {
        ms: String(kD)
      }) : JD("codeEditorWhatRan:secondsTotal", {
        seconds: (kD / 1e3).toFixed(1)
      })
    }

    function qJ(DD, JD) {
      let FD;
      return "waiting" === DD.state ? JD("codeEditorWhatRan:notYet") : (FD = "running" === DD.state ? JD("codeEditorWhatRan:running", {
        count: String(eJ(DD.perSecond))
      }) : 1 === DD.runs ? JD("codeEditorWhatRan:ranOnce", {
        ago: SJ(DD, JD)
      }) : JD("codeEditorWhatRan:ranTimes", {
        count: String(DD.runs),
        ago: SJ(DD, JD)
      }), FD = JD("codeEditorWhatRan:withTotal", {
        label: FD,
        total: nJ(DD, JD)
      }), DD.errors > 0 ? JD("codeEditorWhatRan:withErrors", {
        label: FD,
        errors: fJ(DD, JD)
      }) : FD)
    }

    function IJ(DD, JD, FD) {
      const kD = FD.get(DD);
      return void 0 === kD ? JD("codeEditorWhatRan:waitsForUnknown") : JD("codeEditorWhatRan:waitsFor", {
        when: kD
      })
    }
    const cJ = 1e3,
      CJ = 3e3,
      ZJ = ZD.C.define(),
      VJ = ZD.G.define({
        create: () => null,
        update(DD, JD) {
          for (const FD of JD.effects) FD.is(ZJ) && (DD = FD.value);
          return DD
        }
      });

    function bJ(DD) {
      var JD;
      return JSON.stringify(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.map((DD => {
        let {
          callback: JD,
          state: FD,
          runs: kD,
          errors: sD,
          ms: UD,
          fresh: xD,
          perSecond: dD,
          agoMs: uD
        } = DD;
        return [JD, FD, kD, sD, yJ(UD), xD, eJ(dD), null === uD ? null : hJ(uD)]
      }))) && void 0 !== JD ? JD : null)
    }

    function TJ(DD) {
      var JD;
      let {
        source: FD,
        now: kD
      } = DD;
      const {
        activity: sD,
        runs: UD
      } = FD.getState();
      return null === sD || "notStarted" === (null === (JD = (0, pJ.l)(UD)) || void 0 === JD ? void 0 : JD.verdict) ? null : function(DD, JD) {
        const FD = Math.max(1, DD.windowMs / 1e3);
        return DD.callbacks.filter((DD => {
          let {
            callback: JD
          } = DD;
          return JD !== jJ.i
        })).map((DD => {
          let {
            callback: kD,
            runs: sD,
            recentRuns: UD,
            errors: xD,
            ms: dD,
            lastRanAt: uD
          } = DD;
          const pD = null === uD ? null : Math.max(0, JD - uD),
            zD = UD / FD;
          let jD = "waiting";
          return null !== pD && (jD = zD > 1 ? "running" : "ran"), {
            callback: kD,
            state: jD,
            runs: sD,
            errors: xD,
            ms: dD,
            fresh: null !== pD && pD <= tJ,
            perSecond: zD,
            agoMs: pD
          }
        }))
      }(sD, kD())
    }

    function iJ(DD) {
      return VD.m.fromClass(class {
        constructor(JD) {
          this.view = JD, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = bJ(JD.state.field(VJ)), this.unsubscribe = DD.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), cJ)
        }
        refresh() {
          let JD = TJ(DD);
          const FD = this.view.state.field(VJ);
          null === JD && null !== FD ? (this.clearedAt ??= DD.now(), DD.now() - this.clearedAt < CJ && (JD = FD)) : this.clearedAt = null;
          const kD = bJ(JD);
          kD !== this.shown && (this.shown = kD, this.view.dispatch({
            effects: ZJ.of(JD)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class mJ extends VD.n {
      constructor(DD, JD) {
        super(), this.text = DD, this.className = JD
      }
      eq(DD) {
        return DD.text === this.text && DD.className === this.className
      }
      toDOM() {
        const DD = document.createElement("span");
        return DD.className = this.className, DD.textContent = this.text, DD
      }
    }
    class KJ extends VD.n {
      constructor(DD, JD) {
        super(), this.title = DD, this.text = JD
      }
      eq(DD) {
        return DD.title === this.title && DD.text === this.text
      }
      toDOM() {
        const DD = document.createElement("div");
        DD.className = "WhatRanWaitingBox";
        const JD = document.createElement("strong");
        return JD.textContent = this.title, DD.append(JD, ` ${this.text}`), DD
      }
    }

    function EJ(DD) {
      let {
        state: JD,
        fresh: FD,
        errors: kD
      } = DD;
      return `WhatRan-${JD}${FD?" WhatRanFresh":""}${kD>0?" WhatRanErrors":""}`
    }

    function YJ(DD, JD) {
      let {
        translate: FD,
        plainWords: kD
      } = JD;
      const sD = DD.field(VJ);
      if (null === sD) return VD.d.none;
      const UD = new Map(sD.map((DD => [DD.callback, DD]))),
        xD = (JD, FD) => DD.sliceDoc(JD, FD),
        dD = kD(),
        uD = [];
      for (const {
          callback: pD,
          from: zD,
          to: jD
        }
        of
        function(DD, JD, FD) {
          const kD = new Map;
          for (let sD = DD.topNode.firstChild; null !== sD; sD = sD.nextSibling)
            for (const DD of zJ(sD, JD)) {
              const UD = JD(DD.from, DD.to);
              FD.has(UD) && (kD.delete(UD), kD.set(UD, {
                callback: UD,
                from: sD.from,
                to: sD.to
              }))
            }
          return [...kD.values()]
        }((0, ND.tb)(DD), xD, new Set(UD.keys()))) {
        const JD = UD.get(pD),
          kD = EJ(JD),
          sD = VD.d.line({
            class: `WhatRanLine ${kD}`
          }),
          xD = DD.doc.lineAt(zD),
          tD = DD.doc.lineAt(jD);
        for (let FD = xD.number; FD <= tD.number; FD++) uD.push(sD.range(DD.doc.line(FD).from));
        const eD = new mJ(qJ(JD, FD), `WhatRanLabel ${kD}`);
        if (uD.push(VD.d.widget({
            widget: eD,
            side: 1
          }).range(xD.to)), "waiting" === JD.state) {
          const DD = new KJ(FD("codeEditorWhatRan:waitingTitle"), IJ(pD, FD, dD));
          uD.push(VD.d.widget({
            widget: DD,
            block: !0,
            side: 2
          }).range(xD.to))
        }
      }
      return VD.d.set(uD, !0)
    }

    function MJ(DD) {
      return ZD.G.define({
        create: JD => YJ(JD, DD),
        update: (JD, FD) => FD.state.field(VJ) !== FD.startState.field(VJ, !1) || FD.docChanged || (0, ND.tb)(FD.state) !== (0, ND.tb)(FD.startState) ? YJ(FD.state, DD) : JD,
        provide: DD => VD.h.wD.from(DD)
      })
    }
    var NJ = FD(55474);
    const aJ = "#e45649",
      RJ = "#383a42",
      HJ = "#696c77",
      oJ = "#986801",
      gJ = "#e5e5e6",
      vJ = "#fafafa",
      PJ = "#eaeaeb",
      lJ = "#526fff",
      OJ = VD.h.theme({
        "&": {
          color: RJ,
          backgroundColor: vJ
        },
        ".cm-content": {
          caretColor: lJ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: lJ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: RJ
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid #d4d4d6"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid #d4d4d6"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff40",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#383a420a"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#50a14f26"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#4078f233"
        },
        ".cm-gutters": {
          backgroundColor: vJ,
          color: HJ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: gJ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: PJ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: PJ,
          borderBottomColor: PJ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: gJ,
            color: RJ
          }
        }
      }, {
        dark: !1
      }),
      QJ = ND.b.define([{
        tag: NJ.g.keyword,
        color: "#a626a4"
      }, {
        tag: [NJ.g.name, NJ.g.deleted, NJ.g.character, NJ.g.propertyName, NJ.g.macroName],
        color: aJ
      }, {
        tag: [NJ.g.function(NJ.g.variableName), NJ.g.labelName],
        color: "#4078f2"
      }, {
        tag: [NJ.g.color, NJ.g.constant(NJ.g.name), NJ.g.standard(NJ.g.name)],
        color: oJ
      }, {
        tag: [NJ.g.definition(NJ.g.name), NJ.g.separator],
        color: RJ
      }, {
        tag: [NJ.g.typeName, NJ.g.className, NJ.g.number, NJ.g.changed, NJ.g.annotation, NJ.g.modifier, NJ.g.self, NJ.g.namespace],
        color: "#c18401"
      }, {
        tag: [NJ.g.operator, NJ.g.operatorKeyword, NJ.g.url, NJ.g.escape, NJ.g.regexp, NJ.g.link, NJ.g.special(NJ.g.string)],
        color: "#0184bc"
      }, {
        tag: [NJ.g.meta, NJ.g.comment],
        color: HJ
      }, {
        tag: NJ.g.strong,
        fontWeight: "bold"
      }, {
        tag: NJ.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: NJ.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: NJ.g.link,
        color: HJ,
        textDecoration: "underline"
      }, {
        tag: NJ.g.heading,
        fontWeight: "bold",
        color: aJ
      }, {
        tag: [NJ.g.atom, NJ.g.bool, NJ.g.special(NJ.g.variableName)],
        color: oJ
      }, {
        tag: [NJ.g.processingInstruction, NJ.g.string, NJ.g.inserted],
        color: "#50a14f"
      }, {
        tag: NJ.g.invalid,
        color: "#000000"
      }]),
      XJ = [OJ, (0, ND.ob)(QJ)];
    var wJ = FD(42382),
      WJ = FD(55597);
    const AJ = UD.i.define(),
      DF = UD.k.define({
        create: () => !1,
        update(DD, JD) {
          for (const FD of JD.effects) FD.is(AJ) && (DD = FD.value);
          return DD
        }
      }),
      JF = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function FF(DD, JD) {
      return [DF, UD.l.fromClass(class {
        constructor(DD) {
          this.view = DD, this.onDown = DD => {
            const JD = DD.target instanceof Element && null !== DD.target.closest(".cm-tooltip");
            0 !== DD.button || JD || this.view.state.field(DF) || this.view.dispatch({
              effects: AJ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(DF) && this.view.dispatch({
              effects: AJ.of(!1)
            })
          }, DD.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), UD.v.compute(["selection", DF], (FD => function(DD, JD, FD) {
        const kD = DD.selection.main;
        return kD.empty || DD.field(DF) || DD.sliceDoc(kD.from, kD.to).trim().length < 2 ? null : {
          pos: kD.from,
          above: !0,
          create: DD => {
            const kD = document.createElement("div");
            kD.className = "CodeSelectionActions", kD.setAttribute("role", "toolbar"), kD.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: sD,
                label: UD
              }
              of JF) {
              if (!FD && "explain" !== sD) continue;
              const xD = document.createElement("button");
              xD.type = "button", xD.textContent = UD, "change" !== sD && (xD.title = WJ.b, xD.dataset.asksAi = "true"), xD.addEventListener("mousedown", (DD => {
                DD.preventDefault()
              })), xD.addEventListener("click", (() => {
                const FD = DD.state.selection.main;
                if (FD.empty) return;
                const kD = {
                  action: sD,
                  path: JD,
                  fromLine: DD.state.doc.lineAt(FD.from).number,
                  toLine: DD.state.doc.lineAt(FD.to > FD.from && DD.state.doc.lineAt(FD.to).from === FD.to ? FD.to - 1 : FD.to).number,
                  text: DD.state.sliceDoc(FD.from, FD.to)
                };
                iD.h.zj("WorldCodeAiSelection", kD), DD.dispatch({
                  selection: {
                    anchor: FD.to
                  }
                })
              })), kD.appendChild(xD)
            }
            return {
              dom: kD
            }
          }
        }
      }(FD, DD, JD)))]
    }
    var kF = FD(42351);
    const sF = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      UF = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function xF(DD, JD) {
      const FD = DD[JD];
      let kD = "",
        sD = !1,
        UD = JD + 1;
      for (; UD < DD.length && DD[UD] !== FD && ("`" === FD || "\n" !== DD[UD]);)
        if ("\\" !== DD[UD]) "`" === FD && "$" === DD[UD] && "{" === DD[UD + 1] && (sD = !0), sD || (kD += DD[UD]), UD++;
        else {
          var xD;
          const JD = null !== (xD = DD[UD + 1]) && void 0 !== xD ? xD : "";
          var dD;
          sD || (kD += null !== (dD = UF[JD]) && void 0 !== dD ? dD : JD), UD += 2
        } return {
        end: UD + 1,
        text: kD,
        dynamic: sD
      }
    }

    function dF(DD) {
      const JD = [],
        FD = new Map,
        kD = [];
      let sD = 1,
        UD = 0;
      for (; UD < DD.length;) {
        const dD = DD[UD];
        if ("\n" === dD) sD++, UD++;
        else if ("/" === dD && "/" === DD[UD + 1]) UD = DD.indexOf("\n", UD), UD = -1 === UD ? DD.length : UD;
        else if ("/" === dD && "*" === DD[UD + 1]) {
          const JD = DD.indexOf("*/", UD + 2),
            FD = -1 === JD ? DD.length : JD + 2;
          sD += DD.slice(UD, FD).split("\n").length - 1, UD = FD
        } else if ("'" === dD || '"' === dD || "`" === dD) {
          const {
            end: JD
          } = xF(DD, UD);
          sD += DD.slice(UD, JD).split("\n").length - 1, UD = JD
        } else if ("{" === dD) kD.push(UD++);
        else if ("}" === dD) {
          const DD = kD.pop();
          void 0 !== DD && FD.set(DD, UD), UD++
        } else {
          var xD;
          sF.lastIndex = UD;
          if (!(/[\w$.]/.test(null !== (xD = DD[UD - 1]) && void 0 !== xD ? xD : "") ? null : sF.exec(DD))) {
            UD++;
            continue
          }
          const FD = sF.lastIndex,
            kD = DD[FD],
            dD = "'" === kD || '"' === kD || "`" === kD ? xF(DD, FD).text : "";
          JD.push({
            pos: UD,
            line: sD,
            literal: "" === dD ? null : dD
          }), UD = FD
        }
      }
      return {
        code: DD,
        logCalls: JD,
        closingBrace: FD
      }
    }

    function uF(DD, JD) {
      const FD = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${kD=JD,kD.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var kD;
      const sD = [...DD.matchAll(FD)];
      if (1 !== sD.length) return;
      const {
        index: UD
      } = sD[0];
      return {
        line: DD.slice(0, UD).split("\n").length,
        index: UD,
        end: UD + sD[0][0].length
      }
    }

    function pF(DD, JD) {
      var FD;
      return null === (FD = uF(DD, JD)) || void 0 === FD ? void 0 : FD.line
    }

    function zF(DD, JD) {
      const FD = uF(DD.code, JD);
      if (!FD) return;
      const kD = DD.code.indexOf("\n", DD.code.indexOf("\n", FD.end) + 1),
        sD = -1 === kD ? DD.code.length : kD;
      for (const [UD, xD] of DD.closingBrace)
        if (UD >= FD.end && UD < sD) return {
          from: UD,
          to: xD
        }
    }

    function jF(DD, JD, FD, kD) {
      const sD = new Map;
      for (const xD of new Set([...kD, FD])) {
        const JD = zF(DD, xD);
        JD && sD.set(xD, JD)
      }
      if (FD !== jJ.i && !sD.has(FD)) return;
      const UD = DD.logCalls.filter((DD => {
        if (null !== DD.literal && !JD.startsWith(`"${DD.literal}`)) return !1;
        for (const [JD, kD] of sD)
          if (JD !== FD && DD.pos > kD.from && DD.pos < kD.to) return !1;
        return !0
      }));
      return 1 === UD.length ? UD[0].line : void 0
    }

    function tF(DD) {
      var JD;
      const FD = DD.runs.at(-1);
      return "pending" === (null === FD || void 0 === FD ? void 0 : FD.verdict) ? null : null !== (JD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : 0
    }

    function eF(DD, JD) {
      return "notStarted" === DD.kind || "notStarted" !== (null === JD || void 0 === JD ? void 0 : JD.verdict) && ("error" === DD.kind || "log" === DD.kind)
    }

    function yF(DD, JD, FD) {
      const kD = (0, pJ.d)(DD.kind);
      return {
        line: JD,
        kind: kD ? "error" : "log",
        anchor: FD,
        ...void 0 !== DD.callback ? {
          callback: DD.callback
        } : {},
        text: kD ? (0, kF.d)(DD.text).text : DD.text,
        raw: DD.text,
        count: DD.count,
        lastAt: DD.lastAt,
        emptyValue: kD && /\b(?:undefined|null)\b/.test(DD.text),
        entryIds: [DD.id]
      }
    }

    function hF(DD) {
      return ("error" === DD.kind ? 2 : 0) + ("line" === DD.anchor ? 1 : 0)
    }

    function rF(DD, JD, FD, kD) {
      var sD;
      const UD = DD.runs.at(-1),
        xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.callbacks) && void 0 !== sD ? sD : [],
        dD = new Map,
        uD = DD => {
          const JD = dD.get(DD.line);
          dD.set(DD.line, JD ? function(DD, JD) {
            const [FD, kD] = hF(JD) > hF(DD) || hF(JD) === hF(DD) && JD.lastAt >= DD.lastAt ? [JD, DD] : [DD, JD];
            return {
              ...FD,
              count: FD.kind === kD.kind ? FD.count + kD.count : FD.count,
              lastAt: Math.max(FD.lastAt, kD.lastAt),
              entryIds: [...FD.entryIds, ...kD.entryIds]
            }
          }(JD, DD) : DD)
        };
      let pD;
      for (const zD of function(DD) {
          const JD = tF(DD);
          return DD.entries.filter((DD => DD.runId === JD))
        }(DD)) {
        if (!eF(zD, UD) || !((0, pJ.d)(zD.kind) ? kD.errors : kD.logs)) continue;
        if (zD.location) {
          zD.location.path === JD && uD(yF(zD, zD.location.line, "line"));
          continue
        }
        const DD = zD.codeBlock && JD === wJ.c ? jJ.i : zD.callback;
        if (void 0 === DD) continue;
        if ("log" === zD.kind) {
          pD ??= dF(FD);
          const JD = jF(pD, zD.text, DD, xD);
          void 0 !== JD && uD(yF(zD, JD, "line"));
          continue
        }
        const sD = DD === jJ.i ? void 0 : pF(FD, DD);
        void 0 !== sD && uD(yF(zD, sD, "callback"))
      }
      return [...dD.values()].sort(((DD, JD) => DD.line - JD.line))
    }

    function GF(DD, JD) {
      return (0, dJ.B)(GJ.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${DD}`, JD)
    }

    function BF(DD, JD, FD) {
      const kD = document.createElement(DD);
      return kD.className = JD, FD.appendChild(kD), kD
    }
    class LF {
      constructor(DD) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const JD = BF("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = BF("strong", "cm-codeNotePopoverTitle", JD);
        const FD = BF("button", "cm-codeNotePopoverClose", JD);
        FD.type = "button", FD.textContent = "\xd7", FD.setAttribute("aria-label", GF("close")), FD.addEventListener("mousedown", (DD => {
          DD.preventDefault()
        })), FD.addEventListener("click", DD), this.value = BF("pre", "cm-codeNotePopoverValue", this.dom), this.count = BF("div", "cm-codeNotePopoverCount", this.dom), this.where = BF("div", "cm-codeNotePopoverWhere", this.dom), this.stale = BF("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = GF("stale"), this.raw = BF("details", "cm-codeNotePopoverRaw", this.dom), BF("summary", "", this.raw).textContent = GF("raw"), this.rawText = BF("pre", "", this.raw)
      }
      show(DD) {
        var JD;
        const FD = "error" === DD.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", FD), this.title.textContent = FD ? DD.text : GF("logTitle"), this.value.hidden = FD, this.value.textContent = FD ? "" : DD.text, this.count.hidden = DD.count < 2, this.count.textContent = GF(FD ? "happened" : "printed", {
          count: String(DD.count)
        }), this.where.textContent = GF(function(DD) {
          return "log" === DD.kind ? "whereLog" : "callback" === DD.anchor ? "whereCallback" : DD.emptyValue ? "whereEmpty" : "whereLine"
        }(DD), {
          callback: null !== (JD = DD.callback) && void 0 !== JD ? JD : ""
        }), this.stale.hidden = !DD.stale, this.raw.hidden = !FD || DD.raw === DD.text, this.rawText.textContent = DD.raw
      }
    }
    const SF = 3,
      fF = 250,
      nF = new WeakMap,
      qF = ZD.C.define(),
      IF = ZD.C.define();

    function cF(DD, JD, FD) {
      return JD.notes.flatMap((kD => {
        const sD = function(DD, JD, FD) {
          if (FD < 1 || FD > DD.lines) return null;
          const {
            from: kD,
            to: sD
          } = DD.line(FD);
          return {
            pos: JD.mapPos(kD, 1),
            stale: !1 !== JD.touchesRange(kD, sD)
          }
        }(JD.ran, JD.changes, kD.line);
        return sD ? [{
          ...kD,
          path: DD,
          lineNow: FD.lineAt(sD.pos).number,
          stale: sD.stale || JD.lostEdits
        }] : []
      }))
    }

    function CF(DD) {
      return JSON.stringify(DD.map((DD => {
        let {
          line: JD,
          kind: FD,
          anchor: kD,
          count: sD,
          text: UD
        } = DD;
        return [JD, FD, kD, sD, UD]
      })))
    }
    class ZF extends VD.n {
      constructor(DD, JD) {
        super(), this.note = DD, this.toggle = JD
      }
      eq(DD) {
        const [JD, FD] = [this.note, DD.note];
        return JD.line === FD.line && JD.kind === FD.kind && JD.anchor === FD.anchor && JD.text === FD.text && JD.count === FD.count && JD.stale === FD.stale
      }
      toDOM() {
        const {
          note: DD
        } = this, JD = document.createElement("span");
        JD.className = `cm-codeNoteChip cm-codeNote-${DD.kind}`, JD.classList.toggle("cm-codeNoteSomewhere", "callback" === DD.anchor), JD.classList.toggle("cm-codeNoteStale", DD.stale), JD.setAttribute("role", "button"), JD.title = DD.text;
        const FD = document.createElement("span");
        if (FD.className = "cm-codeNoteChipText", FD.textContent = function(DD) {
            return "log" === DD.kind ? DD.text : (0, kF.d)(DD.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(DD), JD.appendChild(FD), DD.count > 1) {
          const FD = document.createElement("span");
          FD.className = "cm-codeNoteChipCount", FD.textContent = `\xd7${DD.count}`, JD.appendChild(FD)
        }
        return JD.addEventListener("mousedown", (DD => {
          DD.preventDefault()
        })), JD.addEventListener("click", (() => {
          this.toggle(DD.line)
        })), JD
      }
    }
    class VF extends VD.j {
      constructor(DD) {
        super(), this.note = DD
      }
      eq(DD) {
        var JD, FD, kD, sD, UD, xD;
        return (null === (JD = this.note) || void 0 === JD ? void 0 : JD.kind) === (null === (FD = DD.note) || void 0 === FD ? void 0 : FD.kind) && (null === (kD = this.note) || void 0 === kD ? void 0 : kD.anchor) === (null === (sD = DD.note) || void 0 === sD ? void 0 : sD.anchor) && (null === (UD = this.note) || void 0 === UD ? void 0 : UD.stale) === (null === (xD = DD.note) || void 0 === xD ? void 0 : xD.stale)
      }
      toDOM() {
        const DD = document.createElement("span"),
          {
            note: JD
          } = this;
        return DD.className = JD ? `cm-codeNoteDot cm-codeNote-${JD.kind}` : "cm-codeNoteDot", DD.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === JD || void 0 === JD ? void 0 : JD.anchor)), DD.classList.toggle("cm-codeNoteStale", !0 === (null === JD || void 0 === JD ? void 0 : JD.stale)), DD
      }
    }

    function bF(DD, JD, FD) {
      var kD;
      if (!JD.errors && !JD.logs) return [];
      const sD = null !== (kD = nF.get(FD)) && void 0 !== kD ? kD : new Map;
      nF.set(FD, sD);
      const UD = ZD.G.define({
          create(kD) {
            const UD = FD.getState(),
              xD = tF(UD),
              dD = sD.get(DD),
              uD = {
                ran: kD.doc,
                changes: ZD.ChangeSet.empty(kD.doc.length),
                lostEdits: !1
              };
            let pD = uD;
            dD && dD.runKey === xD && (pD = dD.changes.apply(dD.ran).eq(kD.doc) ? dD : {
              ...uD,
              lostEdits: !0
            });
            const zD = null === xD ? [] : rF(UD, DD, pD.ran.toString(), JD),
              jD = {
                runKey: xD,
                ran: pD.ran,
                changes: pD.changes,
                lostEdits: pD.lostEdits,
                notes: zD,
                openLine: null
              };
            return {
              ...jD,
              placed: cF(DD, jD, kD.doc)
            }
          },
          update(JD, FD) {
            let kD = JD;
            FD.docChanged && (kD = {
              ...kD,
              changes: kD.changes.compose(FD.changes)
            });
            for (const DD of FD.effects)
              if (DD.is(qF)) {
                const {
                  runKey: JD,
                  notes: sD
                } = DD.value, UD = JD !== kD.runKey;
                UD && null !== kD.runKey && (kD = {
                  ...kD,
                  ran: FD.state.doc,
                  changes: ZD.ChangeSet.empty(FD.state.doc.length),
                  lostEdits: !1
                }), kD = {
                  ...kD,
                  runKey: JD,
                  notes: sD,
                  openLine: UD ? null : kD.openLine
                }
              } else DD.is(IF) && (kD = {
                ...kD,
                openLine: DD.value
              });
            return kD === JD ? JD : {
              ...kD,
              placed: cF(DD, kD, FD.state.doc)
            }
          },
          provide: DD => VD.cb.compute([DD], (JD => {
            const {
              openLine: FD,
              placed: kD
            } = JD.field(DD), sD = kD.find((DD => DD.line === FD));
            return sD ? {
              pos: JD.doc.line(sD.lineNow).to,
              above: !1,
              create: dD(sD.line)
            } : null
          }))
        }),
        xD = new Map;

      function dD(DD) {
        let JD = xD.get(DD);
        return JD || (JD = JD => {
          const FD = new LF((() => {
              JD.dispatch({
                effects: IF.of(null)
              })
            })),
            kD = JD => {
              const kD = JD.field(UD).placed.find((JD => JD.line === DD));
              kD && FD.show(kD)
            };
          return kD(JD.state), {
            dom: FD.dom,
            update: DD => {
              kD(DD.state)
            }
          }
        }, xD.set(DD, JD)), JD
      }
      const uD = VD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.wD = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = DD => {
            const JD = this.view.state.field(UD).openLine;
            this.view.dispatch({
              effects: IF.of(JD === DD ? null : DD)
            })
          }, this.wD = this.chips(), this.unsubscribe = FD.subscribe((() => {
            this.schedule()
          }))
        }
        update(JD) {
          const FD = JD.state.field(UD);
          (JD.docChanged || JD.viewportChanged || JD.startState.field(UD) !== FD) && (this.wD = this.chips()), JD.docChanged && this.schedule(), sD.set(DD, FD)
        }
        destroy() {
          var DD;
          window.clearTimeout(null !== (DD = this.timer) && void 0 !== DD ? DD : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: DD
          } = this.view, JD = [... function(DD, JD, FD) {
            const kD = DD.filter(JD).sort(((DD, JD) => hF(JD) - hF(DD) || DD.line - JD.line));
            return new Set(kD.slice(0, FD))
          }(DD.field(UD).placed, (JD => {
            const {
              from: FD,
              to: kD
            } = DD.doc.line(JD.lineNow);
            return this.view.tFD.some((DD => DD.from <= kD && DD.to >= FD))
          }), SF)].map((JD => VD.d.widget({
            widget: new ZF(JD, this.toggle),
            side: 1
          }).range(DD.doc.line(JD.lineNow).to)));
          return VD.d.set(JD, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), fF))
        }
        refresh() {
          const kD = FD.getState(),
            sD = tF(kD),
            xD = this.view.state.field(UD),
            dD = sD !== xD.runKey && null !== xD.runKey ? this.view.state.doc : xD.ran,
            uD = null === sD ? [] : rF(kD, DD, dD.toString(), JD);
          sD === xD.runKey && CF(uD) === CF(xD.notes) || this.view.dispatch({
            effects: qF.of({
              runKey: sD,
              notes: uD
            })
          })
        }
      }, {
        provide: DD => VD.h.wD.of((JD => {
          var FD, kD;
          return null !== (FD = null === (kD = JD.plugin(DD)) || void 0 === kD ? void 0 : kD.wD) && void 0 !== FD ? FD : VD.d.none
        }))
      });
      return [UD, uD, (0, VD.D)({
        class: "cm-codeNotesGutter",
        markers: DD => {
          const {
            doc: JD
          } = DD.state, FD = DD.state.field(UD).placed.map((DD => new VF(DD).range(JD.line(DD.lineNow).from)));
          return ZD.w.of(FD, !0)
        },
        initialSpacer: () => new VF(null),
        domEventHandlers: {
          mousedown: (DD, JD, FD) => {
            const kD = ((DD, JD) => {
              const {
                placed: FD,
                openLine: kD
              } = DD.state.field(UD), sD = FD.find((DD => DD.lineNow === JD));
              return !!sD && (DD.dispatch({
                effects: IF.of(kD === sD.line ? null : sD.line)
              }), !0)
            })(DD, DD.state.doc.lineAt(JD.from).number);
            return kD && FD.preventDefault(), kD
          }
        }
      })]
    }
    var TF = FD(42330);

    function iF(DD, JD, FD) {
      const kD = FD || "\n",
        sD = DD.getSourceFile(JD);
      (null === sD || void 0 === sD ? void 0 : sD.text) !== kD && (sD && DD.deleteFile(JD), DD.createFile(JD, kD))
    }
    const mF = new WeakMap;

    function KF(DD, JD) {
      let FD;
      const kD = new Map;
      return sD => {
        var UD, xD, dD;
        null === (UD = FD) || void 0 === UD || UD.disconnect(), FD = new YF;
        const uD = FD.whenVisible,
          pD = DD.languageService.getCompletionsAtPosition(JD, sD.pos, {}),
          zD = DD.getSourceFile(JD);
        if (!pD) return {
          from: sD.pos,
          options: []
        };
        let jD = null !== (xD = null === (dD = pD.optionalReplacementSpan) || void 0 === dD ? void 0 : dD.start) && void 0 !== xD ? xD : sD.pos;
        if (!pD.optionalReplacementSpan) {
          const DD = sD.state.doc.sliceString(0, sD.pos);
          for (; jD > 0 && /[\w$]/.test(DD[jD - 1]);) jD--
        }
        const tD = pD.entries.filter((DD => DD.kind !== hD().ScriptElementKind.warning));
        return {
          from: jD,
          options: tD.map((FD => {
            var UD, xD, dD, pD;
            const tD = null !== (UD = null === (xD = FD.replacementSpan) || void 0 === xD ? void 0 : xD.start) && void 0 !== UD ? UD : jD,
              eD = FD.replacementSpan ? FD.replacementSpan.start + FD.replacementSpan.length : sD.pos,
              yD = null !== (dD = FD.insertText) && void 0 !== dD ? dD : FD.name;
            let rD;
            const GD = () => (rD || DD.getSourceFile(JD) !== zD || (rD = DD.languageService.getCompletionEntryDetails(JD, sD.pos, FD.name, {}, FD.source, {}, FD.data)), rD),
              BD = {
                label: FD.name,
                info: () => {
                  var DD;
                  const JD = hD().displayPartsToString(null === (DD = GD()) || void 0 === DD ? void 0 : DD.documentation);
                  return JD ? document.createTextNode(JD) : null
                },
                apply: DD => {
                  DD.dispatch({
                    changes: {
                      from: tD,
                      to: eD,
                      insert: yD
                    },
                    selection: {
                      anchor: tD + yD.length
                    }
                  })
                }
              };
            return mF.set(BD, {
              details: GD,
              whenVisible: uD,
              knownType: kD,
              typeKey: `${FD.name}\0${null!==(pD=FD.source)&&void 0!==pD?pD:""}`
            }), BD
          }))
        }
      }
    }
    const EF = {
      position: 80,
      render(DD) {
        const JD = mF.get(DD);
        if (!JD) return null;
        const FD = document.createElement("span");
        return FD.className = "cm-completionDetail", FD.textContent = JD.knownType.get(JD.typeKey) || "\xa0", JD.whenVisible(FD, (() => {
          const DD = JD.details();
          if (DD) {
            const kD = hD().displayPartsToString(DD.displayParts);
            JD.knownType.set(JD.typeKey, kD), FD.textContent = kD || "\xa0"
          }
        })), FD
      }
    };
    class YF {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((DD => {
          for (const kD of DD) {
            var JD, FD;
            if (kD.isIntersecting) null === (JD = this.observer) || void 0 === JD || JD.unobserve(kD.target), null === (FD = this.callbacks.get(kD.target)) || void 0 === FD || FD()
          }
        })), this.whenVisible = (DD, JD) => {
          this.observer ? (this.callbacks.set(DD, JD), this.observer.observe(DD)) : JD()
        }
      }
      disconnect() {
        var DD;
        null === (DD = this.observer) || void 0 === DD || DD.disconnect()
      }
    }
    var MF = FD(1349);
    const NF = new Set(["(", "{", "[", "<"]),
      aF = new Set([")", "}", "]", ">"]),
      RF = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function HF(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function FD(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = [];
        for (const sD of DD) {
          let DD;
          DD = "punctuation" === sD.kind ? RF.text : "parameterName" === sD.kind ? RF.parameterName : JD, kD.push({
            str: sD.text,
            style: {
              color: DD,
              opacity: FD ? .5 : void 0
            }
          })
        }
        return kD
      }
      const kD = [];
      if (kD.push(...FD(DD.prefixDisplayParts, RF.text)), DD.parameters.length > 0) {
        kD.push("\n");
        for (let sD = 0; sD < DD.parameters.length; sD++) {
          const UD = DD.parameters[sD];
          kD.push("\t"), kD.push(...FD(UD.displayParts, RF.parameter, null !== JD && sD !== JD)), kD.push("\n")
        }
      }
      return kD.push(...FD(DD.suffixDisplayParts, RF.suffix)), DD.documentation && (kD.push("\n\n"), kD.push(...FD(DD.documentation, RF.docs))), kD
    }
    var oF = function(DD) {
      return DD[DD.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", DD[DD.DuplicateIdentifier = 2300] = "DuplicateIdentifier", DD
    }(oF || {});
    const gF = new Set([oF.DuplicateIdentifier]),
      vF = new Set([oF.VariableDefinedElsewhere]),
      PF = new Set([]),
      lF = "/index.js";

    function OF(DD) {
      return "/" + DD
    }

    function QF(DD) {
      return !!DD && ((0, fD.n)(DD) || (0, fD.l)(DD))
    }

    function XF(DD, JD, FD) {
      return () => {
        let kD = [...JD.languageService.getSemanticDiagnostics(FD), ...JD.languageService.getSyntacticDiagnostics(FD)];
        return kD = kD.filter((DD => !(0, ID.B)(DD.start) && !(0, ID.B)(DD.length) && !gF.has(DD.code))), DD || (kD = kD.filter((DD => !vF.has(DD.code)))), kD.map((DD => ({
          from: DD.start,
          to: DD.start + DD.length,
          message: "string" === typeof DD.messageText ? DD.messageText : DD.messageText.messageText,
          severity: PF.has(DD.code) ? "warning" : "error"
        })))
      }
    }

    function wF(DD) {
      return JD => {
        const FD = document.createElement("div");
        FD.className = "CodeEditorTooltip";
        let kD = !1;
        return queueMicrotask((() => {
          kD || (dD.render((0, MF.jsx)(tD.d, {
            text: DD
          }), FD), JD.requestMeasure())
        })), {
          dom: FD,
          destroy() {
            kD = !0, queueMicrotask((() => {
              dD.unmountComponentAtNode(FD)
            }))
          }
        }
      }
    }

    function WF(DD, JD, FD) {
      return kD => {
        var sD;
        if (!JD) return [];
        const UD = null === (sD = kD.selection.xt[0]) || void 0 === sD ? void 0 : sD.head;
        if (void 0 === UD) return [];
        const xD = DD.languageService.getSignatureHelpItems(FD, UD, {});
        if (!xD || !xD.items.length) return [];
        const dD = xD.applicableSpan.start - xD.items[0].prefixDisplayParts.map((DD => DD.text)).join("").length,
          uD = xD.applicableSpan.start,
          pD = kD.doc.lineAt(UD),
          zD = pD.from,
          jD = Math.min(pD.to, UD);
        let tD, eD;
        return dD < zD ? (tD = zD, eD = jD) : (tD = dD, eD = uD), [{
          pos: tD,
          end: eD,
          above: !1,
          create: wF(HF(xD.items[0], xD.argumentIndex))
        }]
      }
    }

    function AF(DD, JD) {
      return (FD, kD, sD) => {
        const UD = DD.languageService.getQuickInfoAtPosition(JD, kD);
        if (!UD) return [];
        const xD = UD.textSpan.start,
          dD = UD.textSpan.start + UD.textSpan.length;
        if (kD < xD || kD >= dD) return [];
        if (UD.kind === hD().ScriptElementKind.memberFunctionElement || UD.kind === hD().ScriptElementKind.variableElement && "declare" === UD.kindModifiers) {
          const DD = UD.displayParts.findIndex((DD => "space" === DD.kind)); - 1 !== DD && (UD.displayParts = UD.displayParts.slice(DD));
          const JD = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            FD = UD.displayParts.findIndex((DD => "punctuation" === DD.kind && "(" === DD.text)); - 1 !== FD && (JD.prefixDisplayParts = UD.displayParts.slice(0, FD + 1), UD.displayParts = UD.displayParts.slice(FD + 1));
          const kD = UD.displayParts.findLastIndex((DD => "punctuation" === DD.kind && ")" === DD.text)); - 1 !== kD && (JD.suffixDisplayParts = UD.displayParts.slice(kD), UD.displayParts = UD.displayParts.slice(0, kD));
          let sD = 0,
            uD = [];
          for (const xD of UD.displayParts)
            if (NF.has(xD.text) ? sD++ : aF.has(xD.text) && sD--, "lineBreak" !== xD.kind) {
              if ("space" === xD.kind) {
                if (0 === uD.length) continue;
                uD.push({
                  kind: "space",
                  text: " "
                })
              } else uD.push(xD);
              0 === sD && "," === xD.text && (JD.parameters.push({
                displayParts: uD
              }), uD = [])
            } return uD.length > 0 && JD.parameters.push({
            displayParts: uD
          }), JD.documentation = UD.documentation, [{
            pos: xD,
            end: dD,
            above: !0,
            create: wF(HF(JD))
          }]
        }
        const uD = [];
        for (const DD of UD.displayParts) uD.push({
          str: DD.text,
          style: {
            color: RF.text
          }
        });
        if (UD.documentation) {
          uD.push("\n\n");
          for (const DD of UD.documentation) uD.push({
            str: DD.text,
            style: {
              color: RF.docs
            }
          })
        }
        return [{
          pos: xD,
          end: dD,
          above: !0,
          create: wF(uD)
        }]
      }
    }
    const Dk = {
      indentSize: 4,
      tabSize: 4,
      newLineCharacter: "\n",
      convertTabsToSpaces: !0,
      insertSpaceAfterCommaDelimiter: !0,
      insertSpaceAfterSemicolonInForStatements: !0,
      insertSpaceBeforeAndAfterBinaryOperators: !0,
      insertSpaceAfterKeywordsInControlFlowStatements: !0,
      insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
      insertSpaceBeforeFunctionParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
      insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
      insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
      insertSpaceAfterTypeAssertion: !1,
      placeOpenBraceOnNewLineForFunctions: !1,
      placeOpenBraceOnNewLineForControlBlocks: !1,
      semicolons: hD().SemicolonPreference.Insert
    };
    const Jk = UD.i.define(),
      Fk = {
        lineNumbers: !0,
        tabSize: 4
      };

    function kk(DD) {
      let {
        isLobbyCode: JD,
        code: FD,
        onChange: dD,
        canEditCode: tD,
        setTemporaryMessage: yD,
        onEscape: ID,
        showTooltips: PD,
        lightMode: lD,
        collabState: QD,
        onRemoteDocChange: XD,
        files: wD,
        activePath: WD,
        pluginName: DJ,
        pluginFile: JJ,
        pluginSource: FJ,
        setActiveDocReplacer: sJ,
        showAiHints: xJ,
        canAiChangeCode: dJ = tD,
        consoleStore: pJ
      } = DD;
      const [zJ, jJ] = (0, xD.useState)(null), tJ = null === QD || void 0 === QD ? void 0 : QD.version, eJ = null === QD || void 0 === QD ? void 0 : QD.clientID, yJ = (0, xD.useRef)({
        isLobbyCode: JD,
        files: wD,
        code: FD,
        activePath: WD
      }), hJ = (0, xD.useRef)(XD);
      hJ.current = XD;
      const rJ = (0, xD.useRef)(null),
        GJ = (0, xD.useRef)(QD);
      GJ.current = QD;
      const SJ = (0, xD.useRef)(null),
        fJ = (0, xD.useRef)(null),
        nJ = (0, xD.useRef)(null),
        qJ = (0, xD.useRef)(ID);
      qJ.current = ID;
      const IJ = (0, xD.useRef)(FD);
      IJ.current = FD;
      const cJ = (0, xD.useRef)(FJ);
      cJ.current = FJ;
      const [CJ] = (0, TF.w)(TF.l), [ZJ] = (0, TF.w)(TF.p), [bJ] = (0, TF.w)(TF.t), mJ = function(DD, JD, FD, kD) {
        return FD ? `/plugin-preview/${FD}/${null!==kD&&void 0!==kD?kD:"index.ts"}` : DD ? OF(null !== JD && void 0 !== JD ? JD : SD.g) : lF
      }(JD, WD, DJ, JJ);
      (0, xD.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: DD,
            files: JD,
            code: FD,
            activePath: kD
          } = yJ.current, sD = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: hD().ModuleKind.ESNext,
            moduleResolution: hD().ModuleResolutionKind.Bundler,
            target: hD().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(LD.g).map((DD => [DD.specifier, [DD.typesVfsPath]])))
            }
          }, UD = new Map, xD = [];
          if (DD) {
            const DD = null !== JD && void 0 !== JD ? JD : {
              [SD.g]: FD || "\n"
            };
            for (const [JD, FD] of Object.entries(DD)) {
              const DD = OF(JD);
              UD.set(DD, FD || "\n"), xD.push(DD)
            }
            const sD = OF(null !== kD && void 0 !== kD ? kD : SD.g);
            UD.has(sD) ? UD.set(sD, FD || "\n") : (UD.set(sD, FD || "\n"), xD.push(sD)), UD.set("/node_modules/@bloxd/index.d.ts", zD.default), xD.push("/node_modules/@bloxd/index.d.ts");
            for (const JD of Object.values(LD.g)) {
              UD.set(JD.typesVfsPath, JD.types), xD.push(JD.typesVfsPath);
              for (const [DD, FD] of Object.entries(JD.files)) {
                const kD = `/plugin-preview/${JD.name}/${DD}`;
                UD.set(kD, FD || "\n"), xD.push(kD)
              }
            }
          } else UD.set(lF, FD || "\n"), xD.push(lF);
          UD.set("/globals.d.ts", DD ? pD.c : uD.e), UD.set("/lib.d.ts", jD.e), xD.push("/globals.d.ts", "/lib.d.ts");
          const dD = eD.b(UD),
            tD = eD.d(dD, xD, hD(), sD);
          jJ({
            Vj: tD,
            fsMap: UD
          })
        }()
      }), []), (0, xD.useEffect)((() => {
        var DD, kD;
        if (!zJ || !JD) return;
        const {
          Vj: sD,
          fsMap: UD
        } = zJ;
        if (function(DD, JD, FD) {
            const kD = new Set;
            for (const [sD, UD] of Object.entries(FD)) {
              const FD = OF(sD);
              kD.add(FD);
              const xD = UD || "\n";
              JD.get(FD) !== xD && (JD.set(FD, xD), iF(DD, FD, xD))
            }
            for (const sD of [...JD.keys()]) "/globals.d.ts" === sD || "/lib.d.ts" === sD || sD.startsWith("/node_modules/") || sD.startsWith("/plugin-preview/") || kD.has(sD) || (JD.delete(sD), DD.getSourceFile(sD) && DD.deleteFile(sD))
          }(sD, UD, null !== wD && void 0 !== wD ? wD : {
            [SD.g]: FD || "\n"
          }), DJ) return void iF(sD, mJ, FJ || "\n");
        const xD = null !== (DD = null === (kD = rJ.current) || void 0 === kD ? void 0 : kD.state.doc.toString()) && void 0 !== DD ? DD : FD;
        iF(sD, mJ, xD || "\n")
      }), [wD, WD, zJ, DJ, FJ, mJ, FD, JD]), (0, xD.useEffect)((() => {
        if (!zJ) return;
        const {
          Vj: DD
        } = zJ;
        iF(DD, mJ, (DJ ? FJ : FD) || "\n")
      }), [FD, DJ, FJ, mJ, zJ]), (0, xD.useEffect)((() => () => {
        fJ.current && (fJ.current(), fJ.current = null)
      }), []), (0, xD.useEffect)((() => (sJ(((DD, JD) => {
        if (DJ) return !1;
        const FD = rJ.current,
          kD = GJ.current,
          sD = kD ? (0, fD.w)(kD.docKey) : null;
        if (!FD || !kD || SJ.current !== kD.clientID || DD !== sD) return !1;
        const UD = FD.state.doc.toString();
        return UD !== JD && FD.dispatch({
          changes: {
            from: 0,
            to: UD.length,
            insert: JD
          }
        }), !0
      })), () => {
        rJ.current = null, SJ.current = null, sJ(null)
      })), [sJ, DJ]);
      const KJ = JD ? DJ ? null : null !== WD && void 0 !== WD ? WD : SD.g : wJ.c,
        EJ = UJ(rJ, KJ);
      uJ(rJ, yD), (0, qD.f)("FormatCode", (() => {
        if (!zJ || !rJ.current || DJ) return;
        const {
          Vj: DD,
          fsMap: FD
        } = zJ, kD = DD.getSourceFile(mJ).getFullText();
        let sD = 0;
        if (JD && wD)
          for (const [JD, dD] of Object.entries(wD)) JD !== (null !== WD && void 0 !== WD ? WD : SD.g) && (sD += dD.length);
        const UD = function(DD, JD, FD, kD, sD) {
          const UD = DD.languageService.getFormattingEditsForDocument(kD, Dk);
          if (!UD.length) return cD.d.error("Code is already formatted.");
          UD.sort(((DD, JD) => JD.span.start - DD.span.start));
          let xD = DD.getSourceFile(kD).getFullText();
          for (const dD of UD) xD = xD.slice(0, dD.span.start) + dD.uz + xD.slice(dD.span.start + dD.span.length);
          return xD !== (FD ? (0, nD.o)(xD, sD) : (0, nD.k)(xD)) ? cD.d.error("Formatting the code will go beyond the character limit.") : cD.d.value(xD)
        }(DD, 0, JD, mJ, sD);
        if (UD.isError()) return void yD({
          message: UD.asError().message,
          type: "warning"
        });
        const xD = UD.getValue();
        xD && (rJ.current.dispatch({
          changes: {
            from: 0,
            to: kD.length,
            insert: xD
          },
          selection: {
            anchor: xD.length
          }
        }), iF(DD, mJ, xD), dD(xD))
      }));
      const YJ = (0, xD.useMemo)((() => {
        if (!zJ) return [];
        const {
          Vj: DD,
          fsMap: FD
        } = zJ;
        ! function(DD, JD, FD, kD) {
          if (DD.getSourceFile(FD)) return;
          const sD = kD || "\n";
          JD.set(FD, sD), DD.createFile(FD, sD)
        }(DD, FD, mJ, (DJ ? cJ.current : IJ.current) || "\n");
        const xD = JD && QF(DJ ? null !== JJ && void 0 !== JJ ? JJ : "index.ts" : WD),
          dD = [(0, sD.d)({
            jsx: !1,
            typescript: xD
          }), UD.f.highest(UD.d.domEventHandlers({
            keydown: DD => (DD.stopPropagation(), !1)
          })), UD.f.lowest(UD.d.domEventHandlers({
            keydown: DD => "Escape" === DD.key && (qJ.current(), !0)
          })), (0, kD.b)({
            override: [KF(DD, mJ)],
            addToOptions: [EF]
          }), VD.m.fromClass(class {
            constructor(DD) {
              this.view = DD, this.timeout = null, this.scheduleParse()
            }
            update(DD) {
              (DD.docChanged || DD.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const DD = this.view.viewport.to;
                (0, ND.sb)(this.view.state, DD) || (0, ND.O)(this.view, DD, aD) || this.scheduleParse()
              }), RD))
            }
          }), ...AD, ...kJ, UD.d.lineWrapping, UD.k.define({
            create: WF(DD, PD, mJ),
            update(JD, FD) {
              const kD = FD.effects.some((DD => DD.is(Jk)));
              return FD.docChanged || FD.selection || kD ? (iF(DD, mJ, FD.state.doc.toString()), WF(DD, PD, mJ)(FD.state)) : JD
            },
            provide: DD => UD.v.computeN([DD], (JD => JD.field(DD)))
          }), (0, UD.s)(AF(DD, mJ)), (0, GD.h)(XF(JD, DD, mJ)), UD.l.fromClass(class {
            constructor(DD) {
              this.view = DD, this.searchPanel = null
            }
            update(DD) {
              const JD = DD.view.dom.querySelector(".cm-search");
              if (JD !== this.searchPanel) {
                if (this.searchPanel = JD, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (DD => {
                  "Escape" === DD.key && (0, rD.d)(this.view), DD.stopPropagation()
                }))
              }
            }
          })];
        var uD;
        JD && !DJ && bJ && dD.push((uD = {
          source: KD.g,
          now: Date.now,
          translate: BJ,
          plainWords: LJ
        }, [VJ.init((() => TJ(uD))), iJ(uD), MJ(uD)])), xJ && !DJ && dD.push(FF(JD ? null !== WD && void 0 !== WD ? WD : SD.g : wJ.c, dJ)), pJ && !DJ && dD.push(bF(JD ? null !== WD && void 0 !== WD ? WD : SD.g : wJ.c, {
          errors: CJ,
          logs: ZJ
        }, pJ));
        const pD = GJ.current;
        if (pD && !DJ) {
          dD.push(... function(DD, JD, FD, kD, sD) {
            let UD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const xD = (0, fD.w)(FD),
              dD = VD.m.fromClass(class {
                constructor(DD) {
                  this.view = DD, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = iD.h.subscribe("codeCollab", (DD => {
                    DD.docKey === xD && DD.type === fD.c.Updates && (DD.updates ? this.applyUpdates(DD.updates) : this.pull())
                  })), this.runToken = iD.h.subscribe("codeCollabRun", (DD => {
                    DD.docKey === xD && (this.queuedRuns.push({
                      runId: DD.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, CD.k)(this.view.state).length > 0) return;
                  const DD = Date.now() - KD.c / 2;
                  for (const {
                      runId: JD,
                      queuedAt: FD
                    }
                    of this.queuedRuns) FD >= DD && bD.gameBridge.send("sendCodeCollab", {
                    Ps: fD.b.Run,
                    ls: xD,
                    Os: JD
                  });
                  this.queuedRuns = []
                }
                applyUpdates(DD) {
                  const JD = JSON.parse(DD).map((DD => ({
                    clientID: DD.clientID,
                    changes: ZD.ChangeSet.fromJSON(DD.changes)
                  })));
                  JD.length > 0 && (this.view.dispatch((0, CD.i)(this.view.state, JD)), sD && sD(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(DD) {
                  UD && (DD.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const DD = (0, CD.k)(this.view.state);
                  if (this.pushing || !DD.length) return;
                  const JD = Date.now() - this.lastPushTime;
                  if (JD < MD) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), MD - JD)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), ED);
                  const FD = (0, CD.f)(this.view.state),
                    sD = DD.map((DD => ({
                      clientID: DD.clientID,
                      changes: DD.changes.toJSON()
                    }))),
                    UD = JSON.stringify(sD);
                  UD.length <= fD.e ? bD.gameBridge.send("sendCodeCollab", {
                    Ps: fD.b.Push,
                    ls: xD,
                    Os: FD,
                    ws: UD
                  }) : (0, mD.postJsonWithMetricsCookiesAndJsonResponse)(`${kD.gsUrl}/code/collab-push`, TD.i["collab-push"].toBuffer({
                    gameNameWithVariation: kD.gameNameWithVariation,
                    lobbyName: kD.lobbyName,
                    docKey: xD,
                    version: FD,
                    updates: UD
                  }), {
                    retries: 0
                  }).catch((DD => {
                    console.error("[CodeCollab] HTTP push failed", DD)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const DD = (0, CD.f)(this.view.state);
                  (0, mD.postJsonWithMetricsCookiesAndJsonResponse)(`${kD.gsUrl}/code/collab-pull`, TD.i["collab-pull"].toBuffer({
                    gameNameWithVariation: kD.gameNameWithVariation,
                    lobbyName: kD.lobbyName,
                    docKey: xD,
                    fromVersion: DD
                  }), {
                    retries: 1
                  }).then((DD => {
                    this.destroyed || (DD.fullDoc ? iD.h.zj("codeCollabRejoin", {
                      docKey: xD,
                      doc: DD.fullDoc,
                      version: DD.version
                    }) : this.applyUpdates(DD.updates))
                  })).catch((DD => {
                    console.error("[CodeCollab] Pull failed", DD)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const DD = Date.now();
                  if (DD - this.lastCursorSent < YD) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), YD)));
                  this.lastCursorSent = DD;
                  const JD = this.view.state.selection.main;
                  bD.gameBridge.send("sendCodeCollab", {
                    Ps: fD.b.Cursor,
                    ls: xD,
                    FU: JD.anchor,
                    kU: JD.head
                  })
                }
                destroy() {
                  this.destroyed = !0, iD.h.unsubscribe(this.subToken), iD.h.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, CD.d)({
              startVersion: DD,
              clientID: JD
            }), dD]
          }(tJ, eJ, pD.docKey, pD.httpConfig, (DD => {
            var JD;
            null === (JD = hJ.current) || void 0 === JD || JD.call(hJ, DD)
          }), tD));
          const DD = function(DD, JD) {
            const FD = (0, fD.w)(DD);
            return {
              extensions: [OD],
              connect(DD) {
                if (JD) {
                  const FD = JD.map((DD => oD.of({
                    playerId: DD.playerId,
                    playerName: DD.playerName,
                    colour: DD.colour,
                    anchor: DD.anchor,
                    head: DD.head,
                    lastMoved: Date.now()
                  })));
                  FD.length > 0 && DD.dispatch({
                    effects: FD
                  })
                }
                const kD = iD.h.subscribe("codeCollab", (JD => {
                    if (JD.docKey === FD)
                      if (JD.type === fD.c.RemoteCursor) DD.dispatch({
                        effects: oD.of({
                          playerId: JD.playerId,
                          playerName: JD.playerName,
                          colour: JD.colour,
                          anchor: JD.anchor,
                          head: JD.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (JD.type === fD.c.Presence) {
                      const FD = JSON.parse(JD.peers),
                        kD = new Set(FD.map((DD => DD.playerId))),
                        sD = DD.state.field(OD),
                        UD = [];
                      for (const [DD] of sD.cursors) kD.has(DD) || UD.push(gD.of(DD));
                      UD.length > 0 && DD.dispatch({
                        effects: UD
                      })
                    }
                  })),
                  sD = setInterval((() => {
                    DD.dom.isConnected ? DD.dispatch({
                      effects: vD.of(Date.now())
                    }) : clearInterval(sD)
                  }), HD);
                return () => {
                  iD.h.unsubscribe(kD), clearInterval(sD)
                }
              }
            }
          }(pD.docKey, pD.existingCursors);
          dD.push(...DD.extensions), nJ.current = DD.connect
        } else nJ.current = null;
        return dD
      }), [JD, zJ, PD, tJ, eJ, mJ, WD, DJ, JJ, tD, xJ, dJ, CJ, ZJ, bJ, pJ]);
      if (!zJ || !QD && !DJ) return (0, MF.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, MF.jsx)(BD.c, {})
      });
      const NJ = DJ ? `plugin-${DJ}-${null!==JJ&&void 0!==JJ?JJ:"index.ts"}` : QD ? `collab-${QD.clientID}` : `local-${JD}`;
      return (0, MF.jsx)(UD.o, {
        value: DJ ? null !== FJ && void 0 !== FJ ? FJ : "" : FD,
        onChange: dD,
        extensions: YJ,
        className: "CodeEditorContent",
        theme: lD ? XJ : "dark",
        editable: tD && !DJ,
        basicSetup: Fk,
        onCreateEditor: DD => {
          var JD;
          rJ.current = DD, SJ.current = null !== (JD = null === QD || void 0 === QD ? void 0 : QD.clientID) && void 0 !== JD ? JD : null, EJ(DD), fJ.current && fJ.current(), nJ.current && (fJ.current = nJ.current(DD))
        }
      }, NJ)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);