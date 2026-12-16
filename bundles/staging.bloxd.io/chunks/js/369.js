export const id = 369;
export const ids = [369];
export const modules = {
  55379: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => DF
    });
    var Fw = Uw(55383),
      Dw = Uw(55427),
      uw = Uw(55431),
      jw = Uw(76),
      pw = Uw(97),
      ow = Uw(55453),
      Lw = Uw(55461),
      Kw = Uw(7743),
      tw = Uw(55469),
      ew = Uw(2581),
      Qw = Uw(55477),
      hw = Uw(55495),
      Ew = Uw.n(hw),
      Zw = Uw(55439),
      gw = Uw(55444),
      Ww = Uw(1951),
      nw = Uw(42156),
      sw = Uw(824),
      aw = Uw(4323),
      Aw = Uw(41247),
      lw = Uw(1938),
      dw = Uw(797),
      Hw = Uw(1573),
      qw = Uw(55553),
      Mw = Uw(55385),
      mw = Uw(55391),
      fw = Uw(2629),
      Bw = Uw(3474),
      zw = Uw(25),
      Yw = Uw(1462),
      Sw = Uw(42243);
    const iw = 1e4,
      kw = 250,
      xw = 250;
    var Gw = Uw(55407);
    const vw = 50,
      Cw = 100;
    const yw = 2e3,
      Rw = Mw.H.define(),
      Ow = Mw.H.define(),
      Tw = Mw.H.define();
    class Jw extends mw.q {
      constructor(ww, Pw, Uw) {
        super(), this.colour = ww, this.playerName = Pw, this.showName = Uw
      }
      toDOM() {
        const ww = document.createElement("span");
        ww.className = "cm-remote-cursor-wrapper", ww.style.borderLeftColor = this.colour;
        const Pw = document.createElement("span");
        if (Pw.className = "cm-remote-cursor", Pw.style.borderLeftColor = this.colour, ww.appendChild(Pw), this.showName) {
          const Pw = document.createElement("span");
          Pw.className = "cm-remote-cursor-name", Pw.style.backgroundColor = this.colour, Pw.textContent = this.playerName, ww.appendChild(Pw)
        }
        return ww
      }
      eq(ww) {
        return this.colour === ww.colour && this.playerName === ww.playerName && this.showName === ww.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Vw(ww, Pw) {
      const Uw = [],
        Fw = [];
      for (const [, jw] of ww) {
        const ww = Pw - jw.lastMoved < yw;
        if (Uw.push({
            pos: jw.head,
            decoration: mw.e.widget({
              widget: new Jw(jw.colour, jw.playerName, ww),
              side: 1
            })
          }), jw.anchor !== jw.head) {
          const ww = Math.min(jw.anchor, jw.head),
            Pw = Math.max(jw.anchor, jw.head);
          Fw.push({
            from: ww,
            to: Pw,
            decoration: mw.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${jw.colour}33`
              }
            })
          })
        }
      }
      const Dw = new Mw.y,
        uw = [];
      for (const jw of Uw) uw.push({
        bias: 1,
        deco: jw.decoration,
        from: jw.pos,
        to: jw.pos
      });
      for (const jw of Fw) uw.push({
        bias: 0,
        deco: jw.decoration,
        from: jw.from,
        to: jw.to
      });
      uw.sort(((ww, Pw) => ww.from - Pw.from || ww.deco.startSide - Pw.deco.startSide || ww.bias - Pw.bias));
      for (const jw of uw) Dw.add(jw.from, jw.to, jw.deco);
      return Dw.finish()
    }
    const rw = Mw.K.define({
      create: () => ({
        cursors: new Map,
        cD: mw.e.none
      }),
      update(ww, Pw) {
        let Uw = ww.cursors,
          Fw = !1;
        if (Pw.docChanged) {
          const ww = new Map;
          for (const [Fw, Dw] of Uw) ww.set(Fw, {
            ...Dw,
            anchor: Pw.changes.mapPos(Dw.anchor, 1),
            head: Pw.changes.mapPos(Dw.head, 1)
          });
          Uw = ww, Fw = !0
        }
        for (const Dw of Pw.effects)
          if (Dw.is(Rw)) {
            if (!Number.isInteger(Dw.value.anchor) || !Number.isInteger(Dw.value.head)) {
              console.warn(`Code Editor: ignored player ${Dw.value.playerId}'s cursor at ${Dw.value.anchor}-${Dw.value.head}`);
              continue
            }
            const uw = Pw.state.doc.length,
              jw = {
                ...Dw.value,
                anchor: Math.min(Dw.value.anchor, uw),
                head: Math.min(Dw.value.head, uw)
              };
            Uw === ww.cursors && (Uw = new Map(Uw)), Uw.set(jw.playerId, jw), Fw = !0
          } else Dw.is(Ow) ? Uw.has(Dw.value) && (Uw === ww.cursors && (Uw = new Map(Uw)), Uw.delete(Dw.value), Fw = !0) : Dw.is(Tw) && (Fw = !0);
        return Fw ? {
          cursors: Uw,
          cD: Vw(Uw, Date.now())
        } : ww
      },
      provide: ww => mw.l.cD.from(ww, (ww => ww.cD))
    });
    const Iw = Mw.H.define(),
      Xw = mw.e.mark({
        class: "CodeInsertFlash"
      }),
      Nw = Mw.K.define({
        create: () => mw.e.none,
        update(ww, Pw) {
          let Uw = ww.map(Pw.changes);
          for (const Fw of Pw.effects) Fw.is(Iw) && (Uw = Fw.value ? mw.e.set(Xw.range(Fw.value.from, Fw.value.to)) : mw.e.none);
          return Uw
        },
        provide: ww => mw.l.cD.from(ww)
      }),
      bw = Mw.K.define({
        create: () => !1,
        update: (ww, Pw) => ww || void 0 !== Pw.annotation(Mw.Q.userEvent) && !Pw.annotation(Mw.Q.remote)
      }),
      wP = [Nw, bw];

    function PP(ww) {
      return ww.field(bw)
    }
    const UP = Mw.H.define(),
      FP = ["CodeLineFlash", "CodeLineFlashAgain"].map((ww => mw.e.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${ww} 1500ms ease-out`
        }
      }))),
      DP = [Mw.K.define({
        create: () => mw.e.none,
        update(ww, Pw) {
          let Uw = ww.map(Pw.changes);
          for (const Fw of Pw.effects)
            if (Fw.is(UP)) {
              const ww = FP[Uw.iter().value === FP[0] ? 1 : 0];
              Uw = null === Fw.value ? mw.e.none : mw.e.set(ww.range(Fw.value))
            } return Uw
        },
        provide: ww => mw.l.cD.from(ww)
      }), mw.p.fromClass(class {
        constructor(ww) {
          this.view = ww, this.timer = void 0
        }
        update(ww) {
          ww.transactions.some((ww => ww.effects.some((ww => ww.is(UP) && null !== ww.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: UP.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      uP = 3e4;

    function jP(ww, Pw) {
      const Uw = (0, jw.useRef)(null);
      (0, jw.useEffect)((() => {
        var ww;
        (null === (ww = Uw.current) || void 0 === ww ? void 0 : ww.path) !== Pw && (Uw.current = null)
      }), [Pw]);
      const Fw = ww => {
        var Fw;
        const Dw = Uw.current;
        if (null === ww || void 0 === ww || !ww.dom.isConnected || !Dw || Dw.path !== Pw) return;
        Uw.current = null;
        const {
          Qt: jw
        } = Dw;
        if (jw && null !== jw.text && performance.now() - jw.at < uP) {
          const Pw = function(ww, Pw) {
            if (ww === Pw) return null;
            const Uw = Math.min(ww.length, Pw.length);
            let Fw = 0;
            for (; Fw < Uw && ww[Fw] === Pw[Fw];) Fw++;
            let Dw = 0;
            for (; Dw < Uw - Fw && ww[ww.length - 1 - Dw] === Pw[Pw.length - 1 - Dw];) Dw++;
            return {
              from: Fw,
              to: ww.length - Dw,
              insert: Pw.slice(Fw, Pw.length - Dw)
            }
          }(ww.state.doc.toString(), jw.text);
          null !== Pw && ww.dispatch({
            changes: Pw,
            userEvent: jw.placed ? "input" : void 0
          })
        }
        const {
          doc: pw
        } = ww.state, ow = pw.line(Math.min(Math.max(Dw.line, 1), pw.lines)), Lw = ow.from + Math.min(null !== (Fw = Dw.column) && void 0 !== Fw ? Fw : 0, ow.length), Kw = [uw.e.scrollIntoView(Lw, {
          y: "center"
        }), ...jw ? [] : [UP.of(ow.from)]];
        ww.dispatch({
          selection: {
            anchor: Lw
          },
          effects: Kw,
          userEvent: null !== jw && void 0 !== jw && jw.placed ? "select" : void 0
        }), !1 !== (null === jw || void 0 === jw ? void 0 : jw.focused) && ww.focus()
      };
      return (0, lw.i)("CodeEditorGoToLine", (Pw => {
        Uw.current = Pw, Fw(ww.current)
      })), (0, lw.i)("CodeEditorKeepEdits", (() => {
        const Fw = ww.current;
        if (null === Fw || !Fw.dom.isConnected || null === Pw) return;
        const {
          doc: Dw,
          selection: uw
        } = Fw.state, {
          head: jw
        } = uw.main, pw = Dw.lineAt(jw), ow = {
          text: (0, qw.k)(Fw.state).length > 0 ? Dw.toString() : null,
          at: performance.now(),
          focused: Fw.hasFocus,
          placed: PP(Fw.state)
        };
        Uw.current = {
          path: Pw,
          line: pw.number,
          column: jw - pw.from,
          Qt: ow
        }
      })), ww => {
        var Dw;
        const uw = Uw.current;
        !1 === (null === uw || void 0 === uw || null === (Dw = uw.Qt) || void 0 === Dw ? void 0 : Dw.focused) && uw.path === Pw || ww.focus(), Fw(ww)
      }
    }
    var pP = Uw(5363),
      oP = Uw(1527);

    function LP(ww, Pw) {
      const {
        t: Uw
      } = (0, oP.F)();
      (0, lw.i)("CodeEditorInsertText", (Fw => {
        let {
          text: Dw,
          focus: uw
        } = Fw;
        const jw = ww.current,
          pw = null !== jw && void 0 !== jw && jw.dom.isConnected ? function(ww, Pw) {
            if (!PP(ww)) return null;
            const {
              from: Uw,
              to: Fw
            } = ww.selection.main, Dw = Uw + Pw.length;
            return {
              changes: {
                from: Uw,
                to: Fw,
                insert: Pw
              },
              selection: {
                anchor: Dw
              },
              effects: [mw.l.scrollIntoView(Dw, {
                y: "center"
              }), Iw.of({
                from: Uw,
                to: Dw
              })],
              userEvent: "input"
            }
          }(jw.state, Dw) : null;
        null !== jw && null !== pw ? (jw.dispatch(pw), uw && jw.focus(), setTimeout((() => {
          jw.dom.isConnected && jw.dispatch({
            effects: Iw.of(null)
          })
        }), 1500)) : (0, pP.g)(Dw).then((() => {
          Pw({
            message: Uw("codeEditorWorld:pickCopied", {
              coords: Dw
            }),
            type: "success"
          })
        }), (ww => {
          console.error("Pick could not copy the coordinates", ww), Pw({
            message: Uw("codeEditorWorld:pickPlaceCursor", {
              coords: Dw
            }),
            type: "warning"
          })
        }))
      }))
    }
    var KP = Uw(42239);

    function tP(ww, Pw) {
      var Uw;
      if ("ExportDeclaration" === ww.name) {
        var Fw;
        const Uw = null !== (Fw = ww.getChild("FunctionDeclaration")) && void 0 !== Fw ? Fw : ww.getChild("VariableDeclaration");
        return Uw ? tP(Uw, Pw) : []
      }
      if ("FunctionDeclaration" === ww.name || "VariableDeclaration" === ww.name) return ww.getChildren("VariableDefinition");
      const Dw = "ExpressionStatement" === ww.name ? null === (Uw = ww.getChild("AssignmentExpression")) || void 0 === Uw ? void 0 : Uw.firstChild : null;
      return "VariableName" === (null === Dw || void 0 === Dw ? void 0 : Dw.name) ? [Dw] : "MemberExpression" === (null === Dw || void 0 === Dw ? void 0 : Dw.name) && "globalThis." === Pw(Dw.from, Dw.from + 11) && Dw.lastChild ? [Dw.lastChild] : []
    }
    var eP = Uw(42147);
    const QP = 3e3;

    function hP(ww) {
      return ww >= 10 ? 5 * Math.round(ww / 5) : Math.max(1, Math.round(ww))
    }

    function EP(ww) {
      return ww < 10 ? Math.round(10 * ww) / 10 : ww < 1e3 ? Math.round(ww) : 100 * Math.round(ww / 100)
    }

    function ZP(ww) {
      const Pw = Math.floor(ww / 1e3);
      return Pw < 60 ? {
        unit: "s",
        count: Pw
      } : {
        unit: "min",
        count: Math.floor(Pw / 60)
      }
    }
    var gP = Uw(9388),
      WP = Uw(1577);

    function nP(ww, Pw) {
      return (0, oP.A)(WP.i.get().getCurrentLanguageCode(), ww, Pw)
    }

    function sP() {
      return WP.i.get().getCurrentLanguageCode() === WP.e.ENGLISH ? gP.n : new Map
    }

    function aP(ww, Pw) {
      let {
        agoMs: Uw
      } = ww;
      if (null === Uw || Uw < 1e3) return Pw("codeEditorWhatRan:justNow");
      const {
        unit: Fw,
        count: Dw
      } = ZP(Uw);
      return Pw("s" === Fw ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Dw)
      })
    }

    function AP(ww, Pw) {
      let {
        errors: Uw
      } = ww;
      return 1 === Uw ? Pw("codeEditorConsole:activityErrorsOne") : Pw("codeEditorConsole:activityErrors", {
        count: String(Uw)
      })
    }

    function lP(ww, Pw) {
      let {
        ms: Uw
      } = ww;
      const Fw = EP(Uw);
      return Fw < 1e3 ? Pw("codeEditorWhatRan:msTotal", {
        ms: String(Fw)
      }) : Pw("codeEditorWhatRan:secondsTotal", {
        seconds: (Fw / 1e3).toFixed(1)
      })
    }

    function dP(ww, Pw) {
      let Uw;
      return "waiting" === ww.state ? Pw("codeEditorWhatRan:notYet") : (Uw = "running" === ww.state ? Pw("codeEditorWhatRan:running", {
        count: String(hP(ww.perSecond))
      }) : 1 === ww.runs ? Pw("codeEditorWhatRan:ranOnce", {
        ago: aP(ww, Pw)
      }) : Pw("codeEditorWhatRan:ranTimes", {
        count: String(ww.runs),
        ago: aP(ww, Pw)
      }), Uw = Pw("codeEditorWhatRan:withTotal", {
        label: Uw,
        total: lP(ww, Pw)
      }), ww.errors > 0 ? Pw("codeEditorWhatRan:withErrors", {
        label: Uw,
        errors: AP(ww, Pw)
      }) : Uw)
    }

    function HP(ww, Pw, Uw) {
      const Fw = Uw.get(ww);
      return void 0 === Fw ? Pw("codeEditorWhatRan:waitsForUnknown") : Pw("codeEditorWhatRan:waitsFor", {
        when: Fw
      })
    }
    const qP = 1e3,
      MP = 3e3,
      mP = Mw.H.define(),
      fP = Mw.K.define({
        create: () => null,
        update(ww, Pw) {
          for (const Uw of Pw.effects) Uw.is(mP) && (ww = Uw.value);
          return ww
        }
      });

    function BP(ww) {
      var Pw;
      return JSON.stringify(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.map((ww => {
        let {
          callback: Pw,
          state: Uw,
          runs: Fw,
          errors: Dw,
          ms: uw,
          fresh: jw,
          perSecond: pw,
          agoMs: ow
        } = ww;
        return [Pw, Uw, Fw, Dw, EP(uw), jw, hP(pw), null === ow ? null : ZP(ow)]
      }))) && void 0 !== Pw ? Pw : null)
    }

    function zP(ww) {
      var Pw;
      let {
        source: Uw,
        now: Fw
      } = ww;
      const {
        activity: Dw,
        runs: uw
      } = Uw.getState();
      return null === Dw || "notStarted" === (null === (Pw = (0, KP.n)(uw)) || void 0 === Pw ? void 0 : Pw.verdict) ? null : function(ww, Pw) {
        const Uw = Math.max(1, ww.windowMs / 1e3);
        return ww.callbacks.filter((ww => {
          let {
            callback: Pw
          } = ww;
          return Pw !== eP.m
        })).map((ww => {
          let {
            callback: Fw,
            runs: Dw,
            recentRuns: uw,
            errors: jw,
            ms: pw,
            lastRanAt: ow
          } = ww;
          const Lw = null === ow ? null : Math.max(0, Pw - ow),
            Kw = uw / Uw;
          let tw = "waiting";
          return null !== Lw && (tw = Kw > 1 ? "running" : "ran"), {
            callback: Fw,
            state: tw,
            runs: Dw,
            errors: jw,
            ms: pw,
            fresh: null !== Lw && Lw <= QP,
            perSecond: Kw,
            agoMs: Lw
          }
        }))
      }(Dw, Fw())
    }

    function YP(ww) {
      return mw.p.fromClass(class {
        constructor(Pw) {
          this.view = Pw, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = BP(Pw.state.field(fP)), this.unsubscribe = ww.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), qP)
        }
        refresh() {
          let Pw = zP(ww);
          const Uw = this.view.state.field(fP);
          null === Pw && null !== Uw ? (this.clearedAt ??= ww.now(), ww.now() - this.clearedAt < MP && (Pw = Uw)) : this.clearedAt = null;
          const Fw = BP(Pw);
          Fw !== this.shown && (this.shown = Fw, this.view.dispatch({
            effects: mP.of(Pw)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class SP extends mw.q {
      constructor(ww, Pw) {
        super(), this.text = ww, this.className = Pw
      }
      eq(ww) {
        return ww.text === this.text && ww.className === this.className
      }
      toDOM() {
        const ww = document.createElement("span");
        return ww.className = this.className, ww.textContent = this.text, ww
      }
    }
    class iP extends mw.q {
      constructor(ww, Pw) {
        super(), this.title = ww, this.text = Pw
      }
      eq(ww) {
        return ww.title === this.title && ww.text === this.text
      }
      toDOM() {
        const ww = document.createElement("div");
        ww.className = "WhatRanWaitingBox";
        const Pw = document.createElement("strong");
        return Pw.textContent = this.title, ww.append(Pw, ` ${this.text}`), ww
      }
    }

    function kP(ww) {
      let {
        state: Pw,
        fresh: Uw,
        errors: Fw
      } = ww;
      return `WhatRan-${Pw}${Uw?" WhatRanFresh":""}${Fw>0?" WhatRanErrors":""}`
    }

    function xP(ww, Pw) {
      let {
        translate: Uw,
        plainWords: Fw
      } = Pw;
      const Dw = ww.field(fP);
      if (null === Dw) return mw.e.none;
      const uw = new Map(Dw.map((ww => [ww.callback, ww]))),
        jw = (Pw, Uw) => ww.sliceDoc(Pw, Uw),
        pw = Fw(),
        ow = [];
      for (const {
          callback: Lw,
          from: Kw,
          to: tw
        }
        of
        function(ww, Pw, Uw) {
          const Fw = new Map;
          for (let Dw = ww.topNode.firstChild; null !== Dw; Dw = Dw.nextSibling)
            for (const ww of tP(Dw, Pw)) {
              const uw = Pw(ww.from, ww.to);
              Uw.has(uw) && (Fw.delete(uw), Fw.set(uw, {
                callback: uw,
                from: Dw.from,
                to: Dw.to
              }))
            }
          return [...Fw.values()]
        }((0, Gw.sb)(ww), jw, new Set(uw.keys()))) {
        const Pw = uw.get(Lw),
          Fw = kP(Pw),
          Dw = mw.e.line({
            class: `WhatRanLine ${Fw}`
          }),
          jw = ww.doc.lineAt(Kw),
          ew = ww.doc.lineAt(tw);
        for (let Uw = jw.number; Uw <= ew.number; Uw++) ow.push(Dw.range(ww.doc.line(Uw).from));
        const Qw = new SP(dP(Pw, Uw), `WhatRanLabel ${Fw}`);
        if (ow.push(mw.e.widget({
            widget: Qw,
            side: 1
          }).range(jw.to)), "waiting" === Pw.state) {
          const ww = new iP(Uw("codeEditorWhatRan:waitingTitle"), HP(Lw, Uw, pw));
          ow.push(mw.e.widget({
            widget: ww,
            block: !0,
            side: 2
          }).range(jw.to))
        }
      }
      return mw.e.set(ow, !0)
    }

    function GP(ww) {
      return Mw.K.define({
        create: Pw => xP(Pw, ww),
        update: (Pw, Uw) => Uw.state.field(fP) !== Uw.startState.field(fP, !1) || Uw.docChanged || (0, Gw.sb)(Uw.state) !== (0, Gw.sb)(Uw.startState) ? xP(Uw.state, ww) : Pw,
        provide: ww => mw.l.cD.from(ww)
      })
    }
    var vP = Uw(55420);
    const CP = "#e45649",
      yP = "#383a42",
      RP = "#696c77",
      OP = "#986801",
      cP = "#e5e5e6",
      TP = "#fafafa",
      JP = "#eaeaeb",
      VP = "#526fff",
      rP = mw.l.theme({
        "&": {
          color: yP,
          backgroundColor: TP
        },
        ".cm-content": {
          caretColor: VP
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: VP
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: yP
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
          backgroundColor: TP,
          color: RP,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: cP
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: JP
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: JP,
          borderBottomColor: JP
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: cP,
            color: yP
          }
        }
      }, {
        dark: !1
      }),
      IP = Gw.b.define([{
        tag: vP.m.keyword,
        color: "#a626a4"
      }, {
        tag: [vP.m.name, vP.m.deleted, vP.m.character, vP.m.propertyName, vP.m.macroName],
        color: CP
      }, {
        tag: [vP.m.function(vP.m.variableName), vP.m.labelName],
        color: "#4078f2"
      }, {
        tag: [vP.m.color, vP.m.constant(vP.m.name), vP.m.standard(vP.m.name)],
        color: OP
      }, {
        tag: [vP.m.definition(vP.m.name), vP.m.separator],
        color: yP
      }, {
        tag: [vP.m.typeName, vP.m.className, vP.m.number, vP.m.changed, vP.m.annotation, vP.m.modifier, vP.m.self, vP.m.namespace],
        color: "#c18401"
      }, {
        tag: [vP.m.operator, vP.m.operatorKeyword, vP.m.url, vP.m.escape, vP.m.regexp, vP.m.link, vP.m.special(vP.m.string)],
        color: "#0184bc"
      }, {
        tag: [vP.m.meta, vP.m.comment],
        color: RP
      }, {
        tag: vP.m.strong,
        fontWeight: "bold"
      }, {
        tag: vP.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: vP.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vP.m.link,
        color: RP,
        textDecoration: "underline"
      }, {
        tag: vP.m.heading,
        fontWeight: "bold",
        color: CP
      }, {
        tag: [vP.m.atom, vP.m.bool, vP.m.special(vP.m.variableName)],
        color: OP
      }, {
        tag: [vP.m.processingInstruction, vP.m.string, vP.m.inserted],
        color: "#50a14f"
      }, {
        tag: vP.m.invalid,
        color: "#000000"
      }]),
      XP = [rP, (0, Gw.mb)(IP)];
    var NP = Uw(42262),
      bP = Uw(55558);
    const wU = uw.j.define(),
      PU = uw.l.define({
        create: () => !1,
        update(ww, Pw) {
          for (const Uw of Pw.effects) Uw.is(wU) && (ww = Uw.value);
          return ww
        }
      }),
      UU = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function FU(ww, Pw) {
      return [PU, uw.o.fromClass(class {
        constructor(ww) {
          this.view = ww, this.onDown = ww => {
            const Pw = ww.target instanceof Element && null !== ww.target.closest(".cm-tooltip");
            0 !== ww.button || Pw || this.view.state.field(PU) || this.view.dispatch({
              effects: wU.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(PU) && this.view.dispatch({
              effects: wU.of(!1)
            })
          }, ww.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), uw.y.compute(["selection", PU], (Uw => function(ww, Pw, Uw) {
        const Fw = ww.selection.main;
        return Fw.empty || ww.field(PU) || ww.sliceDoc(Fw.from, Fw.to).trim().length < 2 ? null : {
          pos: Fw.from,
          above: !0,
          create: ww => {
            const Fw = document.createElement("div");
            Fw.className = "CodeSelectionActions", Fw.setAttribute("role", "toolbar"), Fw.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Dw,
                label: uw
              }
              of UU) {
              if (!Uw && "explain" !== Dw) continue;
              const jw = document.createElement("button");
              jw.type = "button", jw.textContent = uw, "change" !== Dw && (jw.title = bP.e, jw.dataset.asksAi = "true"), jw.addEventListener("mousedown", (ww => {
                ww.preventDefault()
              })), jw.addEventListener("click", (() => {
                const Uw = ww.state.selection.main;
                if (Uw.empty) return;
                const Fw = {
                  action: Dw,
                  path: Pw,
                  fromLine: ww.state.doc.lineAt(Uw.from).number,
                  toLine: ww.state.doc.lineAt(Uw.to > Uw.from && ww.state.doc.lineAt(Uw.to).from === Uw.to ? Uw.to - 1 : Uw.to).number,
                  text: ww.state.sliceDoc(Uw.from, Uw.to)
                };
                zw.l.Kt("WorldCodeAiSelection", Fw), ww.dispatch({
                  selection: {
                    anchor: Uw.to
                  }
                })
              })), Fw.appendChild(jw)
            }
            return {
              dom: Fw
            }
          }
        }
      }(Uw, ww, Pw)))]
    }
    var DU = Uw(42233);
    const uU = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      jU = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function pU(ww, Pw) {
      const Uw = ww[Pw];
      let Fw = "",
        Dw = !1,
        uw = Pw + 1;
      for (; uw < ww.length && ww[uw] !== Uw && ("`" === Uw || "\n" !== ww[uw]);)
        if ("\\" !== ww[uw]) "`" === Uw && "$" === ww[uw] && "{" === ww[uw + 1] && (Dw = !0), Dw || (Fw += ww[uw]), uw++;
        else {
          var jw;
          const Pw = null !== (jw = ww[uw + 1]) && void 0 !== jw ? jw : "";
          var pw;
          Dw || (Fw += null !== (pw = jU[Pw]) && void 0 !== pw ? pw : Pw), uw += 2
        } return {
        end: uw + 1,
        text: Fw,
        dynamic: Dw
      }
    }

    function oU(ww) {
      const Pw = [],
        Uw = new Map,
        Fw = [];
      let Dw = 1,
        uw = 0;
      for (; uw < ww.length;) {
        const pw = ww[uw];
        if ("\n" === pw) Dw++, uw++;
        else if ("/" === pw && "/" === ww[uw + 1]) uw = ww.indexOf("\n", uw), uw = -1 === uw ? ww.length : uw;
        else if ("/" === pw && "*" === ww[uw + 1]) {
          const Pw = ww.indexOf("*/", uw + 2),
            Uw = -1 === Pw ? ww.length : Pw + 2;
          Dw += ww.slice(uw, Uw).split("\n").length - 1, uw = Uw
        } else if ("'" === pw || '"' === pw || "`" === pw) {
          const {
            end: Pw
          } = pU(ww, uw);
          Dw += ww.slice(uw, Pw).split("\n").length - 1, uw = Pw
        } else if ("{" === pw) Fw.push(uw++);
        else if ("}" === pw) {
          const ww = Fw.pop();
          void 0 !== ww && Uw.set(ww, uw), uw++
        } else {
          var jw;
          uU.lastIndex = uw;
          if (!(/[\w$.]/.test(null !== (jw = ww[uw - 1]) && void 0 !== jw ? jw : "") ? null : uU.exec(ww))) {
            uw++;
            continue
          }
          const Uw = uU.lastIndex,
            Fw = ww[Uw],
            pw = "'" === Fw || '"' === Fw || "`" === Fw ? pU(ww, Uw).text : "";
          Pw.push({
            pos: uw,
            line: Dw,
            literal: "" === pw ? null : pw
          }), uw = Uw
        }
      }
      return {
        code: ww,
        logCalls: Pw,
        closingBrace: Uw
      }
    }

    function LU(ww, Pw) {
      const Uw = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Fw=Pw,Fw.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var Fw;
      const Dw = [...ww.matchAll(Uw)];
      if (1 !== Dw.length) return;
      const {
        index: uw
      } = Dw[0];
      return {
        line: ww.slice(0, uw).split("\n").length,
        index: uw,
        end: uw + Dw[0][0].length
      }
    }

    function KU(ww, Pw) {
      var Uw;
      return null === (Uw = LU(ww, Pw)) || void 0 === Uw ? void 0 : Uw.line
    }

    function tU(ww, Pw) {
      const Uw = LU(ww.code, Pw);
      if (!Uw) return;
      const Fw = ww.code.indexOf("\n", ww.code.indexOf("\n", Uw.end) + 1),
        Dw = -1 === Fw ? ww.code.length : Fw;
      for (const [uw, jw] of ww.closingBrace)
        if (uw >= Uw.end && uw < Dw) return {
          from: uw,
          to: jw
        }
    }

    function eU(ww, Pw, Uw, Fw) {
      const Dw = new Map;
      for (const jw of new Set([...Fw, Uw])) {
        const Pw = tU(ww, jw);
        Pw && Dw.set(jw, Pw)
      }
      if (Uw !== eP.m && !Dw.has(Uw)) return;
      const uw = ww.logCalls.filter((ww => {
        if (null !== ww.literal && !Pw.startsWith(`"${ww.literal}`)) return !1;
        for (const [Pw, Fw] of Dw)
          if (Pw !== Uw && ww.pos > Fw.from && ww.pos < Fw.to) return !1;
        return !0
      }));
      return 1 === uw.length ? uw[0].line : void 0
    }

    function QU(ww) {
      var Pw;
      const Uw = ww.runs.at(-1);
      return "pending" === (null === Uw || void 0 === Uw ? void 0 : Uw.verdict) ? null : null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.id) && void 0 !== Pw ? Pw : 0
    }

    function hU(ww, Pw) {
      return "notStarted" === ww.kind || "notStarted" !== (null === Pw || void 0 === Pw ? void 0 : Pw.verdict) && ("error" === ww.kind || "log" === ww.kind)
    }

    function EU(ww, Pw, Uw) {
      const Fw = (0, KP.h)(ww.kind);
      return {
        line: Pw,
        kind: Fw ? "error" : "log",
        anchor: Uw,
        ...void 0 !== ww.callback ? {
          callback: ww.callback
        } : {},
        text: Fw ? (0, DU.d)(ww.text).text : ww.text,
        raw: ww.text,
        count: ww.count,
        lastAt: ww.lastAt,
        emptyValue: Fw && /\b(?:undefined|null)\b/.test(ww.text),
        entryIds: [ww.id]
      }
    }

    function ZU(ww) {
      return ("error" === ww.kind ? 2 : 0) + ("line" === ww.anchor ? 1 : 0)
    }

    function gU(ww, Pw, Uw, Fw) {
      var Dw;
      const uw = ww.runs.at(-1),
        jw = null !== (Dw = null === uw || void 0 === uw ? void 0 : uw.callbacks) && void 0 !== Dw ? Dw : [],
        pw = new Map,
        ow = ww => {
          const Pw = pw.get(ww.line);
          pw.set(ww.line, Pw ? function(ww, Pw) {
            const [Uw, Fw] = ZU(Pw) > ZU(ww) || ZU(Pw) === ZU(ww) && Pw.lastAt >= ww.lastAt ? [Pw, ww] : [ww, Pw];
            return {
              ...Uw,
              count: Uw.kind === Fw.kind ? Uw.count + Fw.count : Uw.count,
              lastAt: Math.max(Uw.lastAt, Fw.lastAt),
              entryIds: [...Uw.entryIds, ...Fw.entryIds]
            }
          }(Pw, ww) : ww)
        };
      let Lw;
      for (const Kw of function(ww) {
          const Pw = QU(ww);
          return ww.entries.filter((ww => ww.runId === Pw))
        }(ww)) {
        if (!hU(Kw, uw) || !((0, KP.h)(Kw.kind) ? Fw.errors : Fw.logs)) continue;
        if (Kw.location) {
          Kw.location.path === Pw && ow(EU(Kw, Kw.location.line, "line"));
          continue
        }
        const ww = Kw.codeBlock && Pw === NP.d ? eP.m : Kw.callback;
        if (void 0 === ww) continue;
        if ("log" === Kw.kind) {
          Lw ??= oU(Uw);
          const Pw = eU(Lw, Kw.text, ww, jw);
          void 0 !== Pw && ow(EU(Kw, Pw, "line"));
          continue
        }
        const Dw = ww === eP.m ? void 0 : KU(Uw, ww);
        void 0 !== Dw && ow(EU(Kw, Dw, "callback"))
      }
      return [...pw.values()].sort(((ww, Pw) => ww.line - Pw.line))
    }

    function WU(ww, Pw) {
      return (0, oP.A)(WP.i.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ww}`, Pw)
    }

    function nU(ww, Pw, Uw) {
      const Fw = document.createElement(ww);
      return Fw.className = Pw, Uw.appendChild(Fw), Fw
    }
    class sU {
      constructor(ww) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const Pw = nU("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = nU("strong", "cm-codeNotePopoverTitle", Pw);
        const Uw = nU("button", "cm-codeNotePopoverClose", Pw);
        Uw.type = "button", Uw.textContent = "\xd7", Uw.setAttribute("aria-label", WU("close")), Uw.addEventListener("mousedown", (ww => {
          ww.preventDefault()
        })), Uw.addEventListener("click", ww), this.value = nU("pre", "cm-codeNotePopoverValue", this.dom), this.count = nU("div", "cm-codeNotePopoverCount", this.dom), this.where = nU("div", "cm-codeNotePopoverWhere", this.dom), this.stale = nU("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = WU("stale"), this.raw = nU("details", "cm-codeNotePopoverRaw", this.dom), nU("summary", "", this.raw).textContent = WU("raw"), this.rawText = nU("pre", "", this.raw)
      }
      show(ww) {
        var Pw;
        const Uw = "error" === ww.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Uw), this.title.textContent = Uw ? ww.text : WU("logTitle"), this.value.hidden = Uw, this.value.textContent = Uw ? "" : ww.text, this.count.hidden = ww.count < 2, this.count.textContent = WU(Uw ? "happened" : "printed", {
          count: String(ww.count)
        }), this.where.textContent = WU(function(ww) {
          return "log" === ww.kind ? "whereLog" : "callback" === ww.anchor ? "whereCallback" : ww.emptyValue ? "whereEmpty" : "whereLine"
        }(ww), {
          callback: null !== (Pw = ww.callback) && void 0 !== Pw ? Pw : ""
        }), this.stale.hidden = !ww.stale, this.raw.hidden = !Uw || ww.raw === ww.text, this.rawText.textContent = ww.raw
      }
    }
    const aU = 3,
      AU = 250,
      lU = new WeakMap,
      dU = Mw.H.define(),
      HU = Mw.H.define();

    function qU(ww, Pw, Uw) {
      return Pw.notes.flatMap((Fw => {
        const Dw = function(ww, Pw, Uw) {
          if (Uw < 1 || Uw > ww.lines) return null;
          const {
            from: Fw,
            to: Dw
          } = ww.line(Uw);
          return {
            pos: Pw.mapPos(Fw, 1),
            stale: !1 !== Pw.touchesRange(Fw, Dw)
          }
        }(Pw.ran, Pw.changes, Fw.line);
        return Dw ? [{
          ...Fw,
          path: ww,
          lineNow: Uw.lineAt(Dw.pos).number,
          stale: Dw.stale || Pw.lostEdits
        }] : []
      }))
    }

    function MU(ww) {
      return JSON.stringify(ww.map((ww => {
        let {
          line: Pw,
          kind: Uw,
          anchor: Fw,
          count: Dw,
          text: uw
        } = ww;
        return [Pw, Uw, Fw, Dw, uw]
      })))
    }
    class mU extends mw.q {
      constructor(ww, Pw) {
        super(), this.note = ww, this.toggle = Pw
      }
      eq(ww) {
        const [Pw, Uw] = [this.note, ww.note];
        return Pw.line === Uw.line && Pw.kind === Uw.kind && Pw.anchor === Uw.anchor && Pw.text === Uw.text && Pw.count === Uw.count && Pw.stale === Uw.stale
      }
      toDOM() {
        const {
          note: ww
        } = this, Pw = document.createElement("span");
        Pw.className = `cm-codeNoteChip cm-codeNote-${ww.kind}`, Pw.classList.toggle("cm-codeNoteSomewhere", "callback" === ww.anchor), Pw.classList.toggle("cm-codeNoteStale", ww.stale), Pw.setAttribute("role", "button"), Pw.title = ww.text;
        const Uw = document.createElement("span");
        if (Uw.className = "cm-codeNoteChipText", Uw.textContent = function(ww) {
            return "log" === ww.kind ? ww.text : (0, DU.d)(ww.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(ww), Pw.appendChild(Uw), ww.count > 1) {
          const Uw = document.createElement("span");
          Uw.className = "cm-codeNoteChipCount", Uw.textContent = `\xd7${ww.count}`, Pw.appendChild(Uw)
        }
        return Pw.addEventListener("mousedown", (ww => {
          ww.preventDefault()
        })), Pw.addEventListener("click", (() => {
          this.toggle(ww.line)
        })), Pw
      }
    }
    class fU extends mw.n {
      constructor(ww) {
        super(), this.note = ww
      }
      eq(ww) {
        var Pw, Uw, Fw, Dw, uw, jw;
        return (null === (Pw = this.note) || void 0 === Pw ? void 0 : Pw.kind) === (null === (Uw = ww.note) || void 0 === Uw ? void 0 : Uw.kind) && (null === (Fw = this.note) || void 0 === Fw ? void 0 : Fw.anchor) === (null === (Dw = ww.note) || void 0 === Dw ? void 0 : Dw.anchor) && (null === (uw = this.note) || void 0 === uw ? void 0 : uw.stale) === (null === (jw = ww.note) || void 0 === jw ? void 0 : jw.stale)
      }
      toDOM() {
        const ww = document.createElement("span"),
          {
            note: Pw
          } = this;
        return ww.className = Pw ? `cm-codeNoteDot cm-codeNote-${Pw.kind}` : "cm-codeNoteDot", ww.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Pw || void 0 === Pw ? void 0 : Pw.anchor)), ww.classList.toggle("cm-codeNoteStale", !0 === (null === Pw || void 0 === Pw ? void 0 : Pw.stale)), ww
      }
    }

    function BU(ww, Pw, Uw) {
      var Fw;
      if (!Pw.errors && !Pw.logs) return [];
      const Dw = null !== (Fw = lU.get(Uw)) && void 0 !== Fw ? Fw : new Map;
      lU.set(Uw, Dw);
      const uw = Mw.K.define({
          create(Fw) {
            const uw = Uw.getState(),
              jw = QU(uw),
              pw = Dw.get(ww),
              ow = {
                ran: Fw.doc,
                changes: Mw.ChangeSet.empty(Fw.doc.length),
                lostEdits: !1
              };
            let Lw = ow;
            pw && pw.runKey === jw && (Lw = pw.changes.apply(pw.ran).eq(Fw.doc) ? pw : {
              ...ow,
              lostEdits: !0
            });
            const Kw = null === jw ? [] : gU(uw, ww, Lw.ran.toString(), Pw),
              tw = {
                runKey: jw,
                ran: Lw.ran,
                changes: Lw.changes,
                lostEdits: Lw.lostEdits,
                notes: Kw,
                openLine: null
              };
            return {
              ...tw,
              placed: qU(ww, tw, Fw.doc)
            }
          },
          update(Pw, Uw) {
            let Fw = Pw;
            Uw.docChanged && (Fw = {
              ...Fw,
              changes: Fw.changes.compose(Uw.changes)
            });
            for (const ww of Uw.effects)
              if (ww.is(dU)) {
                const {
                  runKey: Pw,
                  notes: Dw
                } = ww.value, uw = Pw !== Fw.runKey;
                uw && null !== Fw.runKey && (Fw = {
                  ...Fw,
                  ran: Uw.state.doc,
                  changes: Mw.ChangeSet.empty(Uw.state.doc.length),
                  lostEdits: !1
                }), Fw = {
                  ...Fw,
                  runKey: Pw,
                  notes: Dw,
                  openLine: uw ? null : Fw.openLine
                }
              } else ww.is(HU) && (Fw = {
                ...Fw,
                openLine: ww.value
              });
            return Fw === Pw ? Pw : {
              ...Fw,
              placed: qU(ww, Fw, Uw.state.doc)
            }
          },
          provide: ww => mw.nb.compute([ww], (Pw => {
            const {
              openLine: Uw,
              placed: Fw
            } = Pw.field(ww), Dw = Fw.find((ww => ww.line === Uw));
            return Dw ? {
              pos: Pw.doc.line(Dw.lineNow).to,
              above: !1,
              create: pw(Dw.line)
            } : null
          }))
        }),
        jw = new Map;

      function pw(ww) {
        let Pw = jw.get(ww);
        return Pw || (Pw = Pw => {
          const Uw = new sU((() => {
              Pw.dispatch({
                effects: HU.of(null)
              })
            })),
            Fw = Pw => {
              const Fw = Pw.field(uw).placed.find((Pw => Pw.line === ww));
              Fw && Uw.show(Fw)
            };
          return Fw(Pw.state), {
            dom: Uw.dom,
            update: ww => {
              Fw(ww.state)
            }
          }
        }, jw.set(ww, Pw)), Pw
      }
      const ow = mw.p.fromClass(class {
        constructor(ww) {
          this.view = ww, this.cD = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = ww => {
            const Pw = this.view.state.field(uw).openLine;
            this.view.dispatch({
              effects: HU.of(Pw === ww ? null : ww)
            })
          }, this.cD = this.chips(), this.unsubscribe = Uw.subscribe((() => {
            this.schedule()
          }))
        }
        update(Pw) {
          const Uw = Pw.state.field(uw);
          (Pw.docChanged || Pw.viewportChanged || Pw.startState.field(uw) !== Uw) && (this.cD = this.chips()), Pw.docChanged && this.schedule(), Dw.set(ww, Uw)
        }
        destroy() {
          var ww;
          window.clearTimeout(null !== (ww = this.timer) && void 0 !== ww ? ww : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: ww
          } = this.view, Pw = [... function(ww, Pw, Uw) {
            const Fw = ww.filter(Pw).sort(((ww, Pw) => ZU(Pw) - ZU(ww) || ww.line - Pw.line));
            return new Set(Fw.slice(0, Uw))
          }(ww.field(uw).placed, (Pw => {
            const {
              from: Uw,
              to: Fw
            } = ww.doc.line(Pw.lineNow);
            return this.view.gUw.some((ww => ww.from <= Fw && ww.to >= Uw))
          }), aU)].map((Pw => mw.e.widget({
            widget: new mU(Pw, this.toggle),
            side: 1
          }).range(ww.doc.line(Pw.lineNow).to)));
          return mw.e.set(Pw, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), AU))
        }
        refresh() {
          const Fw = Uw.getState(),
            Dw = QU(Fw),
            jw = this.view.state.field(uw),
            pw = Dw !== jw.runKey && null !== jw.runKey ? this.view.state.doc : jw.ran,
            ow = null === Dw ? [] : gU(Fw, ww, pw.toString(), Pw);
          Dw === jw.runKey && MU(ow) === MU(jw.notes) || this.view.dispatch({
            effects: dU.of({
              runKey: Dw,
              notes: ow
            })
          })
        }
      }, {
        provide: ww => mw.l.cD.of((Pw => {
          var Uw, Fw;
          return null !== (Uw = null === (Fw = Pw.plugin(ww)) || void 0 === Fw ? void 0 : Fw.cD) && void 0 !== Uw ? Uw : mw.e.none
        }))
      });
      return [uw, ow, (0, mw.F)({
        class: "cm-codeNotesGutter",
        markers: ww => {
          const {
            doc: Pw
          } = ww.state, Uw = ww.state.field(uw).placed.map((ww => new fU(ww).range(Pw.line(ww.lineNow).from)));
          return Mw.A.of(Uw, !0)
        },
        initialSpacer: () => new fU(null),
        domEventHandlers: {
          mousedown: (ww, Pw, Uw) => {
            const Fw = ((ww, Pw) => {
              const {
                placed: Uw,
                openLine: Fw
              } = ww.state.field(uw), Dw = Uw.find((ww => ww.lineNow === Pw));
              return !!Dw && (ww.dispatch({
                effects: HU.of(Fw === Dw.line ? null : Dw.line)
              }), !0)
            })(ww, ww.state.doc.lineAt(Pw.from).number);
            return Fw && Uw.preventDefault(), Fw
          }
        }
      })]
    }
    var zU = Uw(42208);

    function YU(ww, Pw, Uw) {
      const Fw = Uw || "\n",
        Dw = ww.getSourceFile(Pw);
      (null === Dw || void 0 === Dw ? void 0 : Dw.text) !== Fw && (Dw && ww.deleteFile(Pw), ww.createFile(Pw, Fw))
    }
    const SU = new WeakMap;

    function iU(ww, Pw) {
      let Uw;
      const Fw = new Map;
      return Dw => {
        var uw, jw, pw;
        null === (uw = Uw) || void 0 === uw || uw.disconnect(), Uw = new xU;
        const ow = Uw.whenVisible,
          Lw = ww.languageService.getCompletionsAtPosition(Pw, Dw.pos, {}),
          Kw = ww.getSourceFile(Pw);
        if (!Lw) return {
          from: Dw.pos,
          options: []
        };
        let tw = null !== (jw = null === (pw = Lw.optionalReplacementSpan) || void 0 === pw ? void 0 : pw.start) && void 0 !== jw ? jw : Dw.pos;
        if (!Lw.optionalReplacementSpan) {
          const ww = Dw.state.doc.sliceString(0, Dw.pos);
          for (; tw > 0 && /[\w$]/.test(ww[tw - 1]);) tw--
        }
        const ew = Lw.entries.filter((ww => ww.kind !== Ew().ScriptElementKind.warning));
        return {
          from: tw,
          options: ew.map((Uw => {
            var uw, jw, pw, Lw;
            const ew = null !== (uw = null === (jw = Uw.replacementSpan) || void 0 === jw ? void 0 : jw.start) && void 0 !== uw ? uw : tw,
              Qw = Uw.replacementSpan ? Uw.replacementSpan.start + Uw.replacementSpan.length : Dw.pos,
              hw = null !== (pw = Uw.insertText) && void 0 !== pw ? pw : Uw.name;
            let Zw;
            const gw = () => (Zw || ww.getSourceFile(Pw) !== Kw || (Zw = ww.languageService.getCompletionEntryDetails(Pw, Dw.pos, Uw.name, {}, Uw.source, {}, Uw.data)), Zw),
              Ww = {
                label: Uw.name,
                info: () => {
                  var ww;
                  const Pw = Ew().displayPartsToString(null === (ww = gw()) || void 0 === ww ? void 0 : ww.documentation);
                  return Pw ? document.createTextNode(Pw) : null
                },
                apply: ww => {
                  ww.dispatch({
                    changes: {
                      from: ew,
                      to: Qw,
                      insert: hw
                    },
                    selection: {
                      anchor: ew + hw.length
                    }
                  })
                }
              };
            return SU.set(Ww, {
              details: gw,
              whenVisible: ow,
              knownType: Fw,
              typeKey: `${Uw.name}\0${null!==(Lw=Uw.source)&&void 0!==Lw?Lw:""}`
            }), Ww
          }))
        }
      }
    }
    const kU = {
      position: 80,
      render(ww) {
        const Pw = SU.get(ww);
        if (!Pw) return null;
        const Uw = document.createElement("span");
        return Uw.className = "cm-completionDetail", Uw.textContent = Pw.knownType.get(Pw.typeKey) || "\xa0", Pw.whenVisible(Uw, (() => {
          const ww = Pw.details();
          if (ww) {
            const Fw = Ew().displayPartsToString(ww.displayParts);
            Pw.knownType.set(Pw.typeKey, Fw), Uw.textContent = Fw || "\xa0"
          }
        })), Uw
      }
    };
    class xU {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ww => {
          for (const Fw of ww) {
            var Pw, Uw;
            if (Fw.isIntersecting) null === (Pw = this.observer) || void 0 === Pw || Pw.unobserve(Fw.target), null === (Uw = this.callbacks.get(Fw.target)) || void 0 === Uw || Uw()
          }
        })), this.whenVisible = (ww, Pw) => {
          this.observer ? (this.callbacks.set(ww, Pw), this.observer.observe(ww)) : Pw()
        }
      }
      disconnect() {
        var ww;
        null === (ww = this.observer) || void 0 === ww || ww.disconnect()
      }
    }
    var GU = Uw(1428);
    const vU = new Set(["(", "{", "[", "<"]),
      CU = new Set([")", "}", "]", ">"]),
      yU = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function RU(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Uw(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = [];
        for (const Dw of ww) {
          let ww;
          ww = "punctuation" === Dw.kind ? yU.text : "parameterName" === Dw.kind ? yU.parameterName : Pw, Fw.push({
            str: Dw.text,
            style: {
              color: ww,
              opacity: Uw ? .5 : void 0
            }
          })
        }
        return Fw
      }
      const Fw = [];
      if (Fw.push(...Uw(ww.prefixDisplayParts, yU.text)), ww.parameters.length > 0) {
        Fw.push("\n");
        for (let Dw = 0; Dw < ww.parameters.length; Dw++) {
          const uw = ww.parameters[Dw];
          Fw.push("\t"), Fw.push(...Uw(uw.displayParts, yU.parameter, null !== Pw && Dw !== Pw)), Fw.push("\n")
        }
      }
      return Fw.push(...Uw(ww.suffixDisplayParts, yU.suffix)), ww.documentation && (Fw.push("\n\n"), Fw.push(...Uw(ww.documentation, yU.docs))), Fw
    }
    var OU = function(ww) {
      return ww[ww.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ww[ww.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ww
    }(OU || {});
    const cU = new Set([OU.DuplicateIdentifier]),
      TU = new Set([OU.VariableDefinedElsewhere]),
      JU = new Set([]),
      VU = "/index.js";

    function rU(ww) {
      return "/" + ww
    }

    function IU(ww) {
      return !!ww && ((0, aw.l)(ww) || (0, aw.k)(ww))
    }

    function XU(ww, Pw, Uw) {
      return () => {
        let Fw = [...Pw.languageService.getSemanticDiagnostics(Uw), ...Pw.languageService.getSyntacticDiagnostics(Uw)];
        return Fw = Fw.filter((ww => !(0, dw.C)(ww.start) && !(0, dw.C)(ww.length) && !cU.has(ww.code))), ww || (Fw = Fw.filter((ww => !TU.has(ww.code)))), Fw.map((ww => ({
          from: ww.start,
          to: ww.start + ww.length,
          message: "string" === typeof ww.messageText ? ww.messageText : ww.messageText.messageText,
          severity: JU.has(ww.code) ? "warning" : "error"
        })))
      }
    }

    function NU(ww) {
      return Pw => {
        const Uw = document.createElement("div");
        Uw.className = "CodeEditorTooltip";
        let Fw = !1;
        return queueMicrotask((() => {
          Fw || (pw.render((0, GU.jsx)(ew.d, {
            text: ww
          }), Uw), Pw.requestMeasure())
        })), {
          dom: Uw,
          destroy() {
            Fw = !0, queueMicrotask((() => {
              pw.unmountComponentAtNode(Uw)
            }))
          }
        }
      }
    }

    function bU(ww, Pw, Uw) {
      return Fw => {
        var Dw;
        if (!Pw) return [];
        const uw = null === (Dw = Fw.selection.Le[0]) || void 0 === Dw ? void 0 : Dw.head;
        if (void 0 === uw) return [];
        const jw = ww.languageService.getSignatureHelpItems(Uw, uw, {});
        if (!jw || !jw.items.length) return [];
        const pw = jw.applicableSpan.start - jw.items[0].prefixDisplayParts.map((ww => ww.text)).join("").length,
          ow = jw.applicableSpan.start,
          Lw = Fw.doc.lineAt(uw),
          Kw = Lw.from,
          tw = Math.min(Lw.to, uw);
        let ew, Qw;
        return pw < Kw ? (ew = Kw, Qw = tw) : (ew = pw, Qw = ow), [{
          pos: ew,
          end: Qw,
          above: !1,
          create: NU(RU(jw.items[0], jw.argumentIndex))
        }]
      }
    }

    function wF(ww, Pw) {
      return (Uw, Fw, Dw) => {
        const uw = ww.languageService.getQuickInfoAtPosition(Pw, Fw);
        if (!uw) return [];
        const jw = uw.textSpan.start,
          pw = uw.textSpan.start + uw.textSpan.length;
        if (Fw < jw || Fw >= pw) return [];
        if (uw.kind === Ew().ScriptElementKind.memberFunctionElement || uw.kind === Ew().ScriptElementKind.variableElement && "declare" === uw.kindModifiers) {
          const ww = uw.displayParts.findIndex((ww => "space" === ww.kind)); - 1 !== ww && (uw.displayParts = uw.displayParts.slice(ww));
          const Pw = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Uw = uw.displayParts.findIndex((ww => "punctuation" === ww.kind && "(" === ww.text)); - 1 !== Uw && (Pw.prefixDisplayParts = uw.displayParts.slice(0, Uw + 1), uw.displayParts = uw.displayParts.slice(Uw + 1));
          const Fw = uw.displayParts.findLastIndex((ww => "punctuation" === ww.kind && ")" === ww.text)); - 1 !== Fw && (Pw.suffixDisplayParts = uw.displayParts.slice(Fw), uw.displayParts = uw.displayParts.slice(0, Fw));
          let Dw = 0,
            ow = [];
          for (const jw of uw.displayParts)
            if (vU.has(jw.text) ? Dw++ : CU.has(jw.text) && Dw--, "lineBreak" !== jw.kind) {
              if ("space" === jw.kind) {
                if (0 === ow.length) continue;
                ow.push({
                  kind: "space",
                  text: " "
                })
              } else ow.push(jw);
              0 === Dw && "," === jw.text && (Pw.parameters.push({
                displayParts: ow
              }), ow = [])
            } return ow.length > 0 && Pw.parameters.push({
            displayParts: ow
          }), Pw.documentation = uw.documentation, [{
            pos: jw,
            end: pw,
            above: !0,
            create: NU(RU(Pw))
          }]
        }
        const ow = [];
        for (const ww of uw.displayParts) ow.push({
          str: ww.text,
          style: {
            color: yU.text
          }
        });
        if (uw.documentation) {
          ow.push("\n\n");
          for (const ww of uw.documentation) ow.push({
            str: ww.text,
            style: {
              color: yU.docs
            }
          })
        }
        return [{
          pos: jw,
          end: pw,
          above: !0,
          create: NU(ow)
        }]
      }
    }
    const PF = {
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
      semicolons: Ew().SemicolonPreference.Insert
    };
    const UF = uw.j.define(),
      FF = {
        lineNumbers: !0,
        tabSize: 4
      };

    function DF(ww) {
      let {
        isLobbyCode: Pw,
        code: Uw,
        onChange: pw,
        canEditCode: ew,
        setTemporaryMessage: hw,
        onEscape: dw,
        showTooltips: Jw,
        lightMode: Vw,
        collabState: Iw,
        onRemoteDocChange: Xw,
        files: Nw,
        activePath: bw,
        pluginName: PP,
        pluginFile: UP,
        pluginSource: FP,
        setActiveDocReplacer: uP,
        showAiHints: pP,
        canAiChangeCode: oP = ew,
        consoleStore: KP
      } = ww;
      const [tP, eP] = (0, jw.useState)(null), QP = null === Iw || void 0 === Iw ? void 0 : Iw.version, hP = null === Iw || void 0 === Iw ? void 0 : Iw.clientID, EP = (0, jw.useRef)({
        isLobbyCode: Pw,
        files: Nw,
        code: Uw,
        activePath: bw
      }), ZP = (0, jw.useRef)(Xw);
      ZP.current = Xw;
      const gP = (0, jw.useRef)(null),
        WP = (0, jw.useRef)(Iw);
      WP.current = Iw;
      const aP = (0, jw.useRef)(null),
        AP = (0, jw.useRef)(null),
        lP = (0, jw.useRef)(null),
        dP = (0, jw.useRef)(dw);
      dP.current = dw;
      const HP = (0, jw.useRef)(Uw);
      HP.current = Uw;
      const qP = (0, jw.useRef)(FP);
      qP.current = FP;
      const [MP] = (0, zU.v)(zU.j), [mP] = (0, zU.v)(zU.o), [BP] = (0, zU.v)(zU.r), SP = function(ww, Pw, Uw, Fw) {
        return Uw ? `/plugin-preview/${Uw}/${null!==Fw&&void 0!==Fw?Fw:"index.ts"}` : ww ? rU(null !== Pw && void 0 !== Pw ? Pw : sw.g) : VU
      }(Pw, bw, PP, UP);
      (0, jw.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ww,
            files: Pw,
            code: Uw,
            activePath: Fw
          } = EP.current, Dw = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Ew().ModuleKind.ESNext,
            moduleResolution: Ew().ModuleResolutionKind.Bundler,
            target: Ew().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(nw.g).map((ww => [ww.specifier, [ww.typesVfsPath]])))
            }
          }, uw = new Map, jw = [];
          if (ww) {
            const ww = null !== Pw && void 0 !== Pw ? Pw : {
              [sw.g]: Uw || "\n"
            };
            for (const [Pw, Uw] of Object.entries(ww)) {
              const ww = rU(Pw);
              uw.set(ww, Uw || "\n"), jw.push(ww)
            }
            const Dw = rU(null !== Fw && void 0 !== Fw ? Fw : sw.g);
            uw.has(Dw) ? uw.set(Dw, Uw || "\n") : (uw.set(Dw, Uw || "\n"), jw.push(Dw)), uw.set("/node_modules/@bloxd/index.d.ts", Kw.default), jw.push("/node_modules/@bloxd/index.d.ts");
            for (const Pw of Object.values(nw.g)) {
              uw.set(Pw.typesVfsPath, Pw.types), jw.push(Pw.typesVfsPath);
              for (const [ww, Uw] of Object.entries(Pw.files)) {
                const Fw = `/plugin-preview/${Pw.name}/${ww}`;
                uw.set(Fw, Uw || "\n"), jw.push(Fw)
              }
            }
          } else uw.set(VU, Uw || "\n"), jw.push(VU);
          uw.set("/globals.d.ts", ww ? Lw.e : ow.c), uw.set("/lib.d.ts", tw.d), jw.push("/globals.d.ts", "/lib.d.ts");
          const pw = Qw.c(uw),
            ew = Qw.g(pw, jw, Ew(), Dw);
          eP({
            Yt: ew,
            fsMap: uw
          })
        }()
      }), []), (0, jw.useEffect)((() => {
        var ww, Fw;
        if (!tP || !Pw) return;
        const {
          Yt: Dw,
          fsMap: uw
        } = tP;
        if (function(ww, Pw, Uw) {
            const Fw = new Set;
            for (const [Dw, uw] of Object.entries(Uw)) {
              const Uw = rU(Dw);
              Fw.add(Uw);
              const jw = uw || "\n";
              Pw.get(Uw) !== jw && (Pw.set(Uw, jw), YU(ww, Uw, jw))
            }
            for (const Dw of [...Pw.keys()]) "/globals.d.ts" === Dw || "/lib.d.ts" === Dw || Dw.startsWith("/node_modules/") || Dw.startsWith("/plugin-preview/") || Fw.has(Dw) || (Pw.delete(Dw), ww.getSourceFile(Dw) && ww.deleteFile(Dw))
          }(Dw, uw, null !== Nw && void 0 !== Nw ? Nw : {
            [sw.g]: Uw || "\n"
          }), PP) return void YU(Dw, SP, FP || "\n");
        const jw = null !== (ww = null === (Fw = gP.current) || void 0 === Fw ? void 0 : Fw.state.doc.toString()) && void 0 !== ww ? ww : Uw;
        YU(Dw, SP, jw || "\n")
      }), [Nw, bw, tP, PP, FP, SP, Uw, Pw]), (0, jw.useEffect)((() => {
        if (!tP) return;
        const {
          Yt: ww
        } = tP;
        YU(ww, SP, (PP ? FP : Uw) || "\n")
      }), [Uw, PP, FP, SP, tP]), (0, jw.useEffect)((() => () => {
        AP.current && (AP.current(), AP.current = null)
      }), []), (0, jw.useEffect)((() => (uP(((ww, Pw) => {
        if (PP) return !1;
        const Uw = gP.current,
          Fw = WP.current,
          Dw = Fw ? (0, aw.r)(Fw.docKey) : null;
        if (!Uw || !Fw || aP.current !== Fw.clientID || ww !== Dw) return !1;
        const uw = Uw.state.doc.toString();
        return uw !== Pw && Uw.dispatch({
          changes: {
            from: 0,
            to: uw.length,
            insert: Pw
          }
        }), !0
      })), () => {
        gP.current = null, aP.current = null, uP(null)
      })), [uP, PP]);
      const iP = Pw ? PP ? null : null !== bw && void 0 !== bw ? bw : sw.g : NP.d,
        kP = jP(gP, iP);
      LP(gP, hw), (0, lw.i)("FormatCode", (() => {
        if (!tP || !gP.current || PP) return;
        const {
          Yt: ww,
          fsMap: Uw
        } = tP, Fw = ww.getSourceFile(SP).getFullText();
        let Dw = 0;
        if (Pw && Nw)
          for (const [Pw, pw] of Object.entries(Nw)) Pw !== (null !== bw && void 0 !== bw ? bw : sw.g) && (Dw += pw.length);
        const uw = function(ww, Pw, Uw, Fw, Dw) {
          const uw = ww.languageService.getFormattingEditsForDocument(Fw, PF);
          if (!uw.length) return Hw.e.error("Code is already formatted.");
          uw.sort(((ww, Pw) => Pw.span.start - ww.span.start));
          let jw = ww.getSourceFile(Fw).getFullText();
          for (const pw of uw) jw = jw.slice(0, pw.span.start) + pw.Hj + jw.slice(pw.span.start + pw.span.length);
          return jw !== (Uw ? (0, Aw.l)(jw, Dw) : (0, Aw.k)(jw)) ? Hw.e.error("Formatting the code will go beyond the character limit.") : Hw.e.value(jw)
        }(ww, 0, Pw, SP, Dw);
        if (uw.isError()) return void hw({
          message: uw.asError().message,
          type: "warning"
        });
        const jw = uw.getValue();
        jw && (gP.current.dispatch({
          changes: {
            from: 0,
            to: Fw.length,
            insert: jw
          },
          selection: {
            anchor: jw.length
          }
        }), YU(ww, SP, jw), pw(jw))
      }));
      const xP = (0, jw.useMemo)((() => {
        if (!tP) return [];
        const {
          Yt: ww,
          fsMap: Uw
        } = tP;
        ! function(ww, Pw, Uw, Fw) {
          if (ww.getSourceFile(Uw)) return;
          const Dw = Fw || "\n";
          Pw.set(Uw, Dw), ww.createFile(Uw, Dw)
        }(ww, Uw, SP, (PP ? qP.current : HP.current) || "\n");
        const jw = Pw && IU(PP ? null !== UP && void 0 !== UP ? UP : "index.ts" : bw),
          pw = [(0, Dw.d)({
            jsx: !1,
            typescript: jw
          }), uw.i.highest(uw.e.domEventHandlers({
            keydown: ww => (ww.stopPropagation(), !1)
          })), uw.i.lowest(uw.e.domEventHandlers({
            keydown: ww => "Escape" === ww.key && (dP.current(), !0)
          })), (0, Fw.e)({
            override: [iU(ww, SP)],
            addToOptions: [kU]
          }), mw.p.fromClass(class {
            constructor(ww) {
              this.view = ww, this.timeout = null, this.scheduleParse()
            }
            update(ww) {
              (ww.docChanged || ww.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ww = this.view.viewport.to;
                (0, Gw.ob)(this.view.state, ww) || (0, Gw.R)(this.view, ww, vw) || this.scheduleParse()
              }), Cw))
            }
          }), ...wP, ...DP, uw.e.lineWrapping, uw.l.define({
            create: bU(ww, Jw, SP),
            update(Pw, Uw) {
              const Fw = Uw.effects.some((ww => ww.is(UF)));
              return Uw.docChanged || Uw.selection || Fw ? (YU(ww, SP, Uw.state.doc.toString()), bU(ww, Jw, SP)(Uw.state)) : Pw
            },
            provide: ww => uw.y.computeN([ww], (Pw => Pw.field(ww)))
          }), (0, uw.u)(wF(ww, SP)), (0, gw.h)(XU(Pw, ww, SP)), uw.o.fromClass(class {
            constructor(ww) {
              this.view = ww, this.searchPanel = null
            }
            update(ww) {
              const Pw = ww.view.dom.querySelector(".cm-search");
              if (Pw !== this.searchPanel) {
                if (this.searchPanel = Pw, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ww => {
                  "Escape" === ww.key && (0, Zw.e)(this.view), ww.stopPropagation()
                }))
              }
            }
          })];
        var ow;
        Pw && !PP && BP && pw.push((ow = {
          source: Sw.g,
          now: Date.now,
          translate: nP,
          plainWords: sP
        }, [fP.init((() => zP(ow))), YP(ow), GP(ow)])), pP && !PP && pw.push(FU(Pw ? null !== bw && void 0 !== bw ? bw : sw.g : NP.d, oP)), KP && !PP && pw.push(BU(Pw ? null !== bw && void 0 !== bw ? bw : sw.g : NP.d, {
          errors: MP,
          logs: mP
        }, KP));
        const Lw = WP.current;
        if (Lw && !PP) {
          pw.push(... function(ww, Pw, Uw, Fw, Dw) {
            let uw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const jw = (0, aw.r)(Uw),
              pw = mw.p.fromClass(class {
                constructor(ww) {
                  this.view = ww, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = zw.l.subscribe("codeCollab", (ww => {
                    ww.docKey === jw && ww.type === aw.e.Updates && (ww.updates ? this.applyUpdates(ww.updates) : this.pull())
                  })), this.runToken = zw.l.subscribe("codeCollabRun", (ww => {
                    ww.docKey === jw && (this.queuedRuns.push({
                      runId: ww.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, qw.k)(this.view.state).length > 0) return;
                  const ww = Date.now() - Sw.d / 2;
                  for (const {
                      runId: Pw,
                      queuedAt: Uw
                    }
                    of this.queuedRuns) Uw >= ww && fw.gameBridge.send("sendCodeCollab", {
                    sF: aw.b.Run,
                    aF: jw,
                    AF: Pw
                  });
                  this.queuedRuns = []
                }
                applyUpdates(ww) {
                  const Pw = JSON.parse(ww).map((ww => ({
                    clientID: ww.clientID,
                    changes: Mw.ChangeSet.fromJSON(ww.changes)
                  })));
                  Pw.length > 0 && (this.view.dispatch((0, qw.h)(this.view.state, Pw)), Dw && Dw(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ww) {
                  uw && (ww.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ww = (0, qw.k)(this.view.state);
                  if (this.pushing || !ww.length) return;
                  const Pw = Date.now() - this.lastPushTime;
                  if (Pw < xw) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), xw - Pw)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), iw);
                  const Uw = (0, qw.g)(this.view.state),
                    Dw = ww.map((ww => ({
                      clientID: ww.clientID,
                      changes: ww.changes.toJSON()
                    }))),
                    uw = JSON.stringify(Dw);
                  uw.length <= aw.g ? fw.gameBridge.send("sendCodeCollab", {
                    sF: aw.b.Push,
                    aF: jw,
                    AF: Uw,
                    HF: uw
                  }) : (0, Yw.postJsonWithMetricsCookiesAndJsonResponse)(`${Fw.gsUrl}/code/collab-push`, Bw.i["collab-push"].toBuffer({
                    gameNameWithVariation: Fw.gameNameWithVariation,
                    lobbyName: Fw.lobbyName,
                    docKey: jw,
                    version: Uw,
                    updates: uw
                  }), {
                    retries: 0
                  }).catch((ww => {
                    console.error("[CodeCollab] HTTP push failed", ww)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ww = (0, qw.g)(this.view.state);
                  (0, Yw.postJsonWithMetricsCookiesAndJsonResponse)(`${Fw.gsUrl}/code/collab-pull`, Bw.i["collab-pull"].toBuffer({
                    gameNameWithVariation: Fw.gameNameWithVariation,
                    lobbyName: Fw.lobbyName,
                    docKey: jw,
                    fromVersion: ww
                  }), {
                    retries: 1
                  }).then((ww => {
                    this.destroyed || (ww.fullDoc ? zw.l.Kt("codeCollabRejoin", {
                      docKey: jw,
                      doc: ww.fullDoc,
                      version: ww.version
                    }) : this.applyUpdates(ww.updates))
                  })).catch((ww => {
                    console.error("[CodeCollab] Pull failed", ww)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ww = Date.now();
                  if (ww - this.lastCursorSent < kw) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), kw)));
                  this.lastCursorSent = ww;
                  const Pw = this.view.state.selection.main;
                  fw.gameBridge.send("sendCodeCollab", {
                    sF: aw.b.Cursor,
                    aF: jw,
                    fF: Pw.anchor,
                    BF: Pw.head
                  })
                }
                destroy() {
                  this.destroyed = !0, zw.l.unsubscribe(this.subToken), zw.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, qw.c)({
              startVersion: ww,
              clientID: Pw
            }), pw]
          }(QP, hP, Lw.docKey, Lw.httpConfig, (ww => {
            var Pw;
            null === (Pw = ZP.current) || void 0 === Pw || Pw.call(ZP, ww)
          }), ew));
          const ww = function(ww, Pw) {
            const Uw = (0, aw.r)(ww);
            return {
              extensions: [rw],
              connect(ww) {
                if (Pw) {
                  const Uw = Pw.map((ww => Rw.of({
                    playerId: ww.playerId,
                    playerName: ww.playerName,
                    colour: ww.colour,
                    anchor: ww.anchor,
                    head: ww.head,
                    lastMoved: Date.now()
                  })));
                  Uw.length > 0 && ww.dispatch({
                    effects: Uw
                  })
                }
                const Fw = zw.l.subscribe("codeCollab", (Pw => {
                    if (Pw.docKey === Uw)
                      if (Pw.type === aw.e.RemoteCursor) ww.dispatch({
                        effects: Rw.of({
                          playerId: Pw.playerId,
                          playerName: Pw.playerName,
                          colour: Pw.colour,
                          anchor: Pw.anchor,
                          head: Pw.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Pw.type === aw.e.Presence) {
                      const Uw = JSON.parse(Pw.peers),
                        Fw = new Set(Uw.map((ww => ww.playerId))),
                        Dw = ww.state.field(rw),
                        uw = [];
                      for (const [ww] of Dw.cursors) Fw.has(ww) || uw.push(Ow.of(ww));
                      uw.length > 0 && ww.dispatch({
                        effects: uw
                      })
                    }
                  })),
                  Dw = setInterval((() => {
                    ww.dom.isConnected ? ww.dispatch({
                      effects: Tw.of(Date.now())
                    }) : clearInterval(Dw)
                  }), yw);
                return () => {
                  zw.l.unsubscribe(Fw), clearInterval(Dw)
                }
              }
            }
          }(Lw.docKey, Lw.existingCursors);
          pw.push(...ww.extensions), lP.current = ww.connect
        } else lP.current = null;
        return pw
      }), [Pw, tP, Jw, QP, hP, SP, bw, PP, UP, ew, pP, oP, MP, mP, BP, KP]);
      if (!tP || !Iw && !PP) return (0, GU.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, GU.jsx)(Ww.d, {})
      });
      const vP = PP ? `plugin-${PP}-${null!==UP&&void 0!==UP?UP:"index.ts"}` : Iw ? `collab-${Iw.clientID}` : `local-${Pw}`;
      return (0, GU.jsx)(uw.r, {
        value: PP ? null !== FP && void 0 !== FP ? FP : "" : Uw,
        onChange: pw,
        extensions: xP,
        className: "CodeEditorContent",
        theme: Vw ? XP : "dark",
        editable: ew && !PP,
        basicSetup: FF,
        onCreateEditor: ww => {
          var Pw;
          gP.current = ww, aP.current = null !== (Pw = null === Iw || void 0 === Iw ? void 0 : Iw.clientID) && void 0 !== Pw ? Pw : null, kP(ww), AP.current && AP.current(), lP.current && (AP.current = lP.current(ww))
        }
      }, vP)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);