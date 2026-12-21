export const id = 368;
export const ids = [368];
export const modules = {
  55285: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Yr
    });
    var rk = jk(55291),
      Yk = jk(55339),
      Qk = jk(55345),
      wk = jk(76),
      Tk = jk(94),
      ck = jk(55367),
      yk = jk(55370),
      Uk = jk(7769),
      Ak = jk(55375),
      Ck = jk(2571),
      Ek = jk(55382),
      Gk = jk(55397),
      Lk = jk.n(Gk),
      Dk = jk(55354),
      bk = jk(55362),
      Bk = jk(1982),
      Ik = jk(42416),
      dk = jk(791),
      lk = jk(4309),
      Sk = jk(41517),
      qk = jk(1963),
      nk = jk(776),
      Kk = jk(1576),
      ak = jk(55454),
      pk = jk(55297),
      zk = jk(55306),
      Fk = jk(2604),
      Hk = jk(3454),
      Zk = jk(29),
      tk = jk(1463),
      Xk = jk(42504);
    const xk = 1e4,
      Jk = 250,
      Nk = 250;
    var vk = jk(55324);
    const fk = 50,
      ik = 100;
    const Vk = 2e3,
      sk = pk.F.define(),
      uk = pk.F.define(),
      Pk = pk.F.define();
    class mk extends zk.q {
      constructor(kk, Rk, jk) {
        super(), this.colour = kk, this.playerName = Rk, this.showName = jk
      }
      toDOM() {
        const kk = document.createElement("span");
        kk.className = "cm-remote-cursor-wrapper", kk.style.borderLeftColor = this.colour;
        const Rk = document.createElement("span");
        if (Rk.className = "cm-remote-cursor", Rk.style.borderLeftColor = this.colour, kk.appendChild(Rk), this.showName) {
          const Rk = document.createElement("span");
          Rk.className = "cm-remote-cursor-name", Rk.style.backgroundColor = this.colour, Rk.textContent = this.playerName, kk.appendChild(Rk)
        }
        return kk
      }
      eq(kk) {
        return this.colour === kk.colour && this.playerName === kk.playerName && this.showName === kk.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function hk(kk, Rk) {
      const jk = [],
        rk = [];
      for (const [, wk] of kk) {
        const kk = Rk - wk.lastMoved < Vk;
        if (jk.push({
            pos: wk.head,
            decoration: zk.c.widget({
              widget: new mk(wk.colour, wk.playerName, kk),
              side: 1
            })
          }), wk.anchor !== wk.head) {
          const kk = Math.min(wk.anchor, wk.head),
            Rk = Math.max(wk.anchor, wk.head);
          rk.push({
            from: kk,
            to: Rk,
            decoration: zk.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${wk.colour}33`
              }
            })
          })
        }
      }
      const Yk = new pk.y,
        Qk = [];
      for (const wk of jk) Qk.push({
        bias: 1,
        deco: wk.decoration,
        from: wk.pos,
        to: wk.pos
      });
      for (const wk of rk) Qk.push({
        bias: 0,
        deco: wk.decoration,
        from: wk.from,
        to: wk.to
      });
      Qk.sort(((kk, Rk) => kk.from - Rk.from || kk.deco.startSide - Rk.deco.startSide || kk.bias - Rk.bias));
      for (const wk of Qk) Yk.add(wk.from, wk.to, wk.deco);
      return Yk.finish()
    }
    const gk = pk.H.define({
      create: () => ({
        cursors: new Map,
        VR: zk.c.none
      }),
      update(kk, Rk) {
        let jk = kk.cursors,
          rk = !1;
        if (Rk.docChanged) {
          const kk = new Map;
          for (const [rk, Yk] of jk) kk.set(rk, {
            ...Yk,
            anchor: Rk.changes.mapPos(Yk.anchor, 1),
            head: Rk.changes.mapPos(Yk.head, 1)
          });
          jk = kk, rk = !0
        }
        for (const Yk of Rk.effects)
          if (Yk.is(sk)) {
            if (!Number.isInteger(Yk.value.anchor) || !Number.isInteger(Yk.value.head)) {
              console.warn(`Code Editor: ignored player ${Yk.value.playerId}'s cursor at ${Yk.value.anchor}-${Yk.value.head}`);
              continue
            }
            const Qk = Rk.state.doc.length,
              wk = {
                ...Yk.value,
                anchor: Math.min(Yk.value.anchor, Qk),
                head: Math.min(Yk.value.head, Qk)
              };
            jk === kk.cursors && (jk = new Map(jk)), jk.set(wk.playerId, wk), rk = !0
          } else Yk.is(uk) ? jk.has(Yk.value) && (jk === kk.cursors && (jk = new Map(jk)), jk.delete(Yk.value), rk = !0) : Yk.is(Pk) && (rk = !0);
        return rk ? {
          cursors: jk,
          VR: hk(jk, Date.now())
        } : kk
      },
      provide: kk => zk.h.VR.from(kk, (kk => kk.VR))
    });
    const ek = pk.F.define(),
      Wk = zk.c.mark({
        class: "CodeInsertFlash"
      }),
      Ok = pk.H.define({
        create: () => zk.c.none,
        update(kk, Rk) {
          let jk = kk.map(Rk.changes);
          for (const rk of Rk.effects) rk.is(ek) && (jk = rk.value ? zk.c.set(Wk.range(rk.value.from, rk.value.to)) : zk.c.none);
          return jk
        },
        provide: kk => zk.h.VR.from(kk)
      }),
      Mk = pk.H.define({
        create: () => !1,
        update: (kk, Rk) => kk || void 0 !== Rk.annotation(pk.N.userEvent) && !Rk.annotation(pk.N.remote)
      }),
      kR = [Ok, Mk];

    function RR(kk) {
      return kk.field(Mk)
    }
    const jR = pk.F.define(),
      rR = ["CodeLineFlash", "CodeLineFlashAgain"].map((kk => zk.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${kk} 1500ms ease-out`
        }
      }))),
      YR = [pk.H.define({
        create: () => zk.c.none,
        update(kk, Rk) {
          let jk = kk.map(Rk.changes);
          for (const rk of Rk.effects)
            if (rk.is(jR)) {
              const kk = rR[jk.iter().value === rR[0] ? 1 : 0];
              jk = null === rk.value ? zk.c.none : zk.c.set(kk.range(rk.value))
            } return jk
        },
        provide: kk => zk.h.VR.from(kk)
      }), zk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.timer = void 0
        }
        update(kk) {
          kk.transactions.some((kk => kk.effects.some((kk => kk.is(jR) && null !== kk.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: jR.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      QR = 3e4;

    function wR(kk, Rk) {
      const jk = (0, wk.useRef)(null);
      (0, wk.useEffect)((() => {
        var kk;
        (null === (kk = jk.current) || void 0 === kk ? void 0 : kk.path) !== Rk && (jk.current = null)
      }), [Rk]);
      const rk = kk => {
        var rk;
        const Yk = jk.current;
        if (null === kk || void 0 === kk || !kk.dom.isConnected || !Yk || Yk.path !== Rk) return;
        jk.current = null;
        const {
          DA: wk
        } = Yk;
        if (wk && null !== wk.text && performance.now() - wk.at < QR) {
          const Rk = function(kk, Rk) {
            if (kk === Rk) return null;
            const jk = Math.min(kk.length, Rk.length);
            let rk = 0;
            for (; rk < jk && kk[rk] === Rk[rk];) rk++;
            let Yk = 0;
            for (; Yk < jk - rk && kk[kk.length - 1 - Yk] === Rk[Rk.length - 1 - Yk];) Yk++;
            return {
              from: rk,
              to: kk.length - Yk,
              insert: Rk.slice(rk, Rk.length - Yk)
            }
          }(kk.state.doc.toString(), wk.text);
          null !== Rk && kk.dispatch({
            changes: Rk,
            userEvent: wk.placed ? "input" : void 0
          })
        }
        const {
          doc: Tk
        } = kk.state, ck = Tk.line(Math.min(Math.max(Yk.line, 1), Tk.lines)), yk = ck.from + Math.min(null !== (rk = Yk.column) && void 0 !== rk ? rk : 0, ck.length), Uk = [Qk.d.scrollIntoView(yk, {
          y: "center"
        }), ...wk ? [] : [jR.of(ck.from)]];
        kk.dispatch({
          selection: {
            anchor: yk
          },
          effects: Uk,
          userEvent: null !== wk && void 0 !== wk && wk.placed ? "select" : void 0
        }), !1 !== (null === wk || void 0 === wk ? void 0 : wk.focused) && kk.focus()
      };
      return (0, qk.e)("CodeEditorGoToLine", (Rk => {
        jk.current = Rk, rk(kk.current)
      })), (0, qk.e)("CodeEditorKeepEdits", (() => {
        const rk = kk.current;
        if (null === rk || !rk.dom.isConnected || null === Rk) return;
        const {
          doc: Yk,
          selection: Qk
        } = rk.state, {
          head: wk
        } = Qk.main, Tk = Yk.lineAt(wk), ck = {
          text: (0, ak.k)(rk.state).length > 0 ? Yk.toString() : null,
          at: performance.now(),
          focused: rk.hasFocus,
          placed: RR(rk.state)
        };
        jk.current = {
          path: Rk,
          line: Tk.number,
          column: wk - Tk.from,
          DA: ck
        }
      })), kk => {
        var Yk;
        const Qk = jk.current;
        !1 === (null === Qk || void 0 === Qk || null === (Yk = Qk.DA) || void 0 === Yk ? void 0 : Yk.focused) && Qk.path === Rk || kk.focus(), rk(kk)
      }
    }
    var TR = jk(5378),
      cR = jk(1528);

    function yR(kk, Rk) {
      const {
        t: jk
      } = (0, cR.D)();
      (0, qk.e)("CodeEditorInsertText", (rk => {
        let {
          text: Yk,
          focus: Qk
        } = rk;
        const wk = kk.current,
          Tk = null !== wk && void 0 !== wk && wk.dom.isConnected ? function(kk, Rk) {
            if (!RR(kk)) return null;
            const {
              from: jk,
              to: rk
            } = kk.selection.main, Yk = jk + Rk.length;
            return {
              changes: {
                from: jk,
                to: rk,
                insert: Rk
              },
              selection: {
                anchor: Yk
              },
              effects: [zk.h.scrollIntoView(Yk, {
                y: "center"
              }), ek.of({
                from: jk,
                to: Yk
              })],
              userEvent: "input"
            }
          }(wk.state, Yk) : null;
        null !== wk && null !== Tk ? (wk.dispatch(Tk), Qk && wk.focus(), setTimeout((() => {
          wk.dom.isConnected && wk.dispatch({
            effects: ek.of(null)
          })
        }), 1500)) : (0, TR.j)(Yk).then((() => {
          Rk({
            message: jk("codeEditorWorld:pickCopied", {
              coords: Yk
            }),
            type: "success"
          })
        }), (kk => {
          console.error("Pick could not copy the coordinates", kk), Rk({
            message: jk("codeEditorWorld:pickPlaceCursor", {
              coords: Yk
            }),
            type: "warning"
          })
        }))
      }))
    }
    var UR = jk(42499);

    function AR(kk, Rk) {
      var jk;
      if ("ExportDeclaration" === kk.name) {
        var rk;
        const jk = null !== (rk = kk.getChild("FunctionDeclaration")) && void 0 !== rk ? rk : kk.getChild("VariableDeclaration");
        return jk ? AR(jk, Rk) : []
      }
      if ("FunctionDeclaration" === kk.name || "VariableDeclaration" === kk.name) return kk.getChildren("VariableDefinition");
      const Yk = "ExpressionStatement" === kk.name ? null === (jk = kk.getChild("AssignmentExpression")) || void 0 === jk ? void 0 : jk.firstChild : null;
      return "VariableName" === (null === Yk || void 0 === Yk ? void 0 : Yk.name) ? [Yk] : "MemberExpression" === (null === Yk || void 0 === Yk ? void 0 : Yk.name) && "globalThis." === Rk(Yk.from, Yk.from + 11) && Yk.lastChild ? [Yk.lastChild] : []
    }
    var CR = jk(42387);
    const ER = 3e3;

    function GR(kk) {
      return kk >= 10 ? 5 * Math.round(kk / 5) : Math.max(1, Math.round(kk))
    }

    function LR(kk) {
      return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
    }

    function DR(kk) {
      const Rk = Math.floor(kk / 1e3);
      return Rk < 60 ? {
        unit: "s",
        count: Rk
      } : {
        unit: "min",
        count: Math.floor(Rk / 60)
      }
    }
    var bR = jk(9508),
      BR = jk(1583);

    function IR(kk, Rk) {
      return (0, cR.v)(BR.i.get().getCurrentLanguageCode(), kk, Rk)
    }

    function dR() {
      return BR.i.get().getCurrentLanguageCode() === BR.e.ENGLISH ? bR.r : new Map
    }

    function lR(kk, Rk) {
      let {
        agoMs: jk
      } = kk;
      if (null === jk || jk < 1e3) return Rk("codeEditorWhatRan:justNow");
      const {
        unit: rk,
        count: Yk
      } = DR(jk);
      return Rk("s" === rk ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Yk)
      })
    }

    function SR(kk, Rk) {
      let {
        errors: jk
      } = kk;
      return 1 === jk ? Rk("codeEditorConsole:activityErrorsOne") : Rk("codeEditorConsole:activityErrors", {
        count: String(jk)
      })
    }

    function qR(kk, Rk) {
      let {
        ms: jk
      } = kk;
      const rk = LR(jk);
      return rk < 1e3 ? Rk("codeEditorWhatRan:msTotal", {
        ms: String(rk)
      }) : Rk("codeEditorWhatRan:secondsTotal", {
        seconds: (rk / 1e3).toFixed(1)
      })
    }

    function nR(kk, Rk) {
      let jk;
      return "waiting" === kk.state ? Rk("codeEditorWhatRan:notYet") : (jk = "running" === kk.state ? Rk("codeEditorWhatRan:running", {
        count: String(GR(kk.perSecond))
      }) : 1 === kk.runs ? Rk("codeEditorWhatRan:ranOnce", {
        ago: lR(kk, Rk)
      }) : Rk("codeEditorWhatRan:ranTimes", {
        count: String(kk.runs),
        ago: lR(kk, Rk)
      }), jk = Rk("codeEditorWhatRan:withTotal", {
        label: jk,
        total: qR(kk, Rk)
      }), kk.errors > 0 ? Rk("codeEditorWhatRan:withErrors", {
        label: jk,
        errors: SR(kk, Rk)
      }) : jk)
    }

    function KR(kk, Rk, jk) {
      const rk = jk.get(kk);
      return void 0 === rk ? Rk("codeEditorWhatRan:waitsForUnknown") : Rk("codeEditorWhatRan:waitsFor", {
        when: rk
      })
    }
    const aR = 1e3,
      pR = 3e3,
      zR = pk.F.define(),
      FR = pk.H.define({
        create: () => null,
        update(kk, Rk) {
          for (const jk of Rk.effects) jk.is(zR) && (kk = jk.value);
          return kk
        }
      });

    function HR(kk) {
      var Rk;
      return JSON.stringify(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.map((kk => {
        let {
          callback: Rk,
          state: jk,
          runs: rk,
          errors: Yk,
          ms: Qk,
          fresh: wk,
          perSecond: Tk,
          agoMs: ck
        } = kk;
        return [Rk, jk, rk, Yk, LR(Qk), wk, GR(Tk), null === ck ? null : DR(ck)]
      }))) && void 0 !== Rk ? Rk : null)
    }

    function ZR(kk) {
      var Rk;
      let {
        source: jk,
        now: rk
      } = kk;
      const {
        activity: Yk,
        runs: Qk
      } = jk.getState();
      return null === Yk || "notStarted" === (null === (Rk = (0, UR.h)(Qk)) || void 0 === Rk ? void 0 : Rk.verdict) ? null : function(kk, Rk) {
        const jk = Math.max(1, kk.windowMs / 1e3);
        return kk.callbacks.filter((kk => {
          let {
            callback: Rk
          } = kk;
          return Rk !== CR.i
        })).map((kk => {
          let {
            callback: rk,
            runs: Yk,
            recentRuns: Qk,
            errors: wk,
            ms: Tk,
            lastRanAt: ck
          } = kk;
          const yk = null === ck ? null : Math.max(0, Rk - ck),
            Uk = Qk / jk;
          let Ak = "waiting";
          return null !== yk && (Ak = Uk > 1 ? "running" : "ran"), {
            callback: rk,
            state: Ak,
            runs: Yk,
            errors: wk,
            ms: Tk,
            fresh: null !== yk && yk <= ER,
            perSecond: Uk,
            agoMs: yk
          }
        }))
      }(Yk, rk())
    }

    function oR(kk) {
      return zk.m.fromClass(class {
        constructor(Rk) {
          this.view = Rk, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = HR(Rk.state.field(FR)), this.unsubscribe = kk.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), aR)
        }
        refresh() {
          let Rk = ZR(kk);
          const jk = this.view.state.field(FR);
          null === Rk && null !== jk ? (this.clearedAt ??= kk.now(), kk.now() - this.clearedAt < pR && (Rk = jk)) : this.clearedAt = null;
          const rk = HR(Rk);
          rk !== this.shown && (this.shown = rk, this.view.dispatch({
            effects: zR.of(Rk)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class tR extends zk.q {
      constructor(kk, Rk) {
        super(), this.text = kk, this.className = Rk
      }
      eq(kk) {
        return kk.text === this.text && kk.className === this.className
      }
      toDOM() {
        const kk = document.createElement("span");
        return kk.className = this.className, kk.textContent = this.text, kk
      }
    }
    class XR extends zk.q {
      constructor(kk, Rk) {
        super(), this.title = kk, this.text = Rk
      }
      eq(kk) {
        return kk.title === this.title && kk.text === this.text
      }
      toDOM() {
        const kk = document.createElement("div");
        kk.className = "WhatRanWaitingBox";
        const Rk = document.createElement("strong");
        return Rk.textContent = this.title, kk.append(Rk, ` ${this.text}`), kk
      }
    }

    function xR(kk) {
      let {
        state: Rk,
        fresh: jk,
        errors: rk
      } = kk;
      return `WhatRan-${Rk}${jk?" WhatRanFresh":""}${rk>0?" WhatRanErrors":""}`
    }

    function JR(kk, Rk) {
      let {
        translate: jk,
        plainWords: rk
      } = Rk;
      const Yk = kk.field(FR);
      if (null === Yk) return zk.c.none;
      const Qk = new Map(Yk.map((kk => [kk.callback, kk]))),
        wk = (Rk, jk) => kk.sliceDoc(Rk, jk),
        Tk = rk(),
        ck = [];
      for (const {
          callback: yk,
          from: Uk,
          to: Ak
        }
        of
        function(kk, Rk, jk) {
          const rk = new Map;
          for (let Yk = kk.topNode.firstChild; null !== Yk; Yk = Yk.nextSibling)
            for (const kk of AR(Yk, Rk)) {
              const Qk = Rk(kk.from, kk.to);
              jk.has(Qk) && (rk.delete(Qk), rk.set(Qk, {
                callback: Qk,
                from: Yk.from,
                to: Yk.to
              }))
            }
          return [...rk.values()]
        }((0, vk.eb)(kk), wk, new Set(Qk.keys()))) {
        const Rk = Qk.get(yk),
          rk = xR(Rk),
          Yk = zk.c.line({
            class: `WhatRanLine ${rk}`
          }),
          wk = kk.doc.lineAt(Uk),
          Ck = kk.doc.lineAt(Ak);
        for (let jk = wk.number; jk <= Ck.number; jk++) ck.push(Yk.range(kk.doc.line(jk).from));
        const Ek = new tR(nR(Rk, jk), `WhatRanLabel ${rk}`);
        if (ck.push(zk.c.widget({
            widget: Ek,
            side: 1
          }).range(wk.to)), "waiting" === Rk.state) {
          const kk = new XR(jk("codeEditorWhatRan:waitingTitle"), KR(yk, jk, Tk));
          ck.push(zk.c.widget({
            widget: kk,
            block: !0,
            side: 2
          }).range(wk.to))
        }
      }
      return zk.c.set(ck, !0)
    }

    function NR(kk) {
      return pk.H.define({
        create: Rk => JR(Rk, kk),
        update: (Rk, jk) => jk.state.field(FR) !== jk.startState.field(FR, !1) || jk.docChanged || (0, vk.eb)(jk.state) !== (0, vk.eb)(jk.startState) ? JR(jk.state, kk) : Rk,
        provide: kk => zk.h.VR.from(kk)
      })
    }
    var vR = jk(55336);
    const fR = "#e45649",
      iR = "#383a42",
      VR = "#696c77",
      sR = "#986801",
      uR = "#e5e5e6",
      PR = "#fafafa",
      mR = "#eaeaeb",
      hR = "#526fff",
      gR = zk.h.theme({
        "&": {
          color: iR,
          backgroundColor: PR
        },
        ".cm-content": {
          caretColor: hR
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: hR
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: iR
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
          backgroundColor: PR,
          color: VR,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: uR
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: mR
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: mR,
          borderBottomColor: mR
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: uR,
            color: iR
          }
        }
      }, {
        dark: !1
      }),
      eR = vk.d.define([{
        tag: vR.k.keyword,
        color: "#a626a4"
      }, {
        tag: [vR.k.name, vR.k.deleted, vR.k.character, vR.k.propertyName, vR.k.macroName],
        color: fR
      }, {
        tag: [vR.k.function(vR.k.variableName), vR.k.labelName],
        color: "#4078f2"
      }, {
        tag: [vR.k.color, vR.k.constant(vR.k.name), vR.k.standard(vR.k.name)],
        color: sR
      }, {
        tag: [vR.k.definition(vR.k.name), vR.k.separator],
        color: iR
      }, {
        tag: [vR.k.typeName, vR.k.className, vR.k.number, vR.k.changed, vR.k.annotation, vR.k.modifier, vR.k.self, vR.k.namespace],
        color: "#c18401"
      }, {
        tag: [vR.k.operator, vR.k.operatorKeyword, vR.k.url, vR.k.escape, vR.k.regexp, vR.k.link, vR.k.special(vR.k.string)],
        color: "#0184bc"
      }, {
        tag: [vR.k.meta, vR.k.comment],
        color: VR
      }, {
        tag: vR.k.strong,
        fontWeight: "bold"
      }, {
        tag: vR.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: vR.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vR.k.link,
        color: VR,
        textDecoration: "underline"
      }, {
        tag: vR.k.heading,
        fontWeight: "bold",
        color: fR
      }, {
        tag: [vR.k.atom, vR.k.bool, vR.k.special(vR.k.variableName)],
        color: sR
      }, {
        tag: [vR.k.processingInstruction, vR.k.string, vR.k.inserted],
        color: "#50a14f"
      }, {
        tag: vR.k.invalid,
        color: "#000000"
      }]),
      WR = [gR, (0, vk.bb)(eR)];
    var OR = jk(42520),
      MR = jk(55460);
    const kj = Qk.l.define(),
      Rj = Qk.o.define({
        create: () => !1,
        update(kk, Rk) {
          for (const jk of Rk.effects) jk.is(kj) && (kk = jk.value);
          return kk
        }
      }),
      jj = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function rj(kk, Rk) {
      return [Rj, Qk.r.fromClass(class {
        constructor(kk) {
          this.view = kk, this.onDown = kk => {
            const Rk = kk.target instanceof Element && null !== kk.target.closest(".cm-tooltip");
            0 !== kk.button || Rk || this.view.state.field(Rj) || this.view.dispatch({
              effects: kj.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Rj) && this.view.dispatch({
              effects: kj.of(!1)
            })
          }, kk.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Qk.w.compute(["selection", Rj], (jk => function(kk, Rk, jk) {
        const rk = kk.selection.main;
        return rk.empty || kk.field(Rj) || kk.sliceDoc(rk.from, rk.to).trim().length < 2 ? null : {
          pos: rk.from,
          above: !0,
          create: kk => {
            const rk = document.createElement("div");
            rk.className = "CodeSelectionActions", rk.setAttribute("role", "toolbar"), rk.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Yk,
                label: Qk
              }
              of jj) {
              if (!jk && "explain" !== Yk) continue;
              const wk = document.createElement("button");
              wk.type = "button", wk.textContent = Qk, "change" !== Yk && (wk.title = MR.b, wk.dataset.asksAi = "true"), wk.addEventListener("mousedown", (kk => {
                kk.preventDefault()
              })), wk.addEventListener("click", (() => {
                const jk = kk.state.selection.main;
                if (jk.empty) return;
                const rk = {
                  action: Yk,
                  path: Rk,
                  fromLine: kk.state.doc.lineAt(jk.from).number,
                  toLine: kk.state.doc.lineAt(jk.to > jk.from && kk.state.doc.lineAt(jk.to).from === jk.to ? jk.to - 1 : jk.to).number,
                  text: kk.state.sliceDoc(jk.from, jk.to)
                };
                Zk.l.EA("WorldCodeAiSelection", rk), kk.dispatch({
                  selection: {
                    anchor: jk.to
                  }
                })
              })), rk.appendChild(wk)
            }
            return {
              dom: rk
            }
          }
        }
      }(jk, kk, Rk)))]
    }
    var Yj = jk(42494);
    const Qj = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      wj = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function Tj(kk, Rk) {
      const jk = kk[Rk];
      let rk = "",
        Yk = !1,
        Qk = Rk + 1;
      for (; Qk < kk.length && kk[Qk] !== jk && ("`" === jk || "\n" !== kk[Qk]);)
        if ("\\" !== kk[Qk]) "`" === jk && "$" === kk[Qk] && "{" === kk[Qk + 1] && (Yk = !0), Yk || (rk += kk[Qk]), Qk++;
        else {
          var wk;
          const Rk = null !== (wk = kk[Qk + 1]) && void 0 !== wk ? wk : "";
          var Tk;
          Yk || (rk += null !== (Tk = wj[Rk]) && void 0 !== Tk ? Tk : Rk), Qk += 2
        } return {
        end: Qk + 1,
        text: rk,
        dynamic: Yk
      }
    }

    function cj(kk) {
      const Rk = [],
        jk = new Map,
        rk = [];
      let Yk = 1,
        Qk = 0;
      for (; Qk < kk.length;) {
        const Tk = kk[Qk];
        if ("\n" === Tk) Yk++, Qk++;
        else if ("/" === Tk && "/" === kk[Qk + 1]) Qk = kk.indexOf("\n", Qk), Qk = -1 === Qk ? kk.length : Qk;
        else if ("/" === Tk && "*" === kk[Qk + 1]) {
          const Rk = kk.indexOf("*/", Qk + 2),
            jk = -1 === Rk ? kk.length : Rk + 2;
          Yk += kk.slice(Qk, jk).split("\n").length - 1, Qk = jk
        } else if ("'" === Tk || '"' === Tk || "`" === Tk) {
          const {
            end: Rk
          } = Tj(kk, Qk);
          Yk += kk.slice(Qk, Rk).split("\n").length - 1, Qk = Rk
        } else if ("{" === Tk) rk.push(Qk++);
        else if ("}" === Tk) {
          const kk = rk.pop();
          void 0 !== kk && jk.set(kk, Qk), Qk++
        } else {
          var wk;
          Qj.lastIndex = Qk;
          if (!(/[\w$.]/.test(null !== (wk = kk[Qk - 1]) && void 0 !== wk ? wk : "") ? null : Qj.exec(kk))) {
            Qk++;
            continue
          }
          const jk = Qj.lastIndex,
            rk = kk[jk],
            Tk = "'" === rk || '"' === rk || "`" === rk ? Tj(kk, jk).text : "";
          Rk.push({
            pos: Qk,
            line: Yk,
            literal: "" === Tk ? null : Tk
          }), Qk = jk
        }
      }
      return {
        code: kk,
        logCalls: Rk,
        closingBrace: jk
      }
    }

    function yj(kk, Rk) {
      const jk = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${rk=Rk,rk.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var rk;
      const Yk = [...kk.matchAll(jk)];
      if (1 !== Yk.length) return;
      const {
        index: Qk
      } = Yk[0];
      return {
        line: kk.slice(0, Qk).split("\n").length,
        index: Qk,
        end: Qk + Yk[0][0].length
      }
    }

    function Uj(kk, Rk) {
      var jk;
      return null === (jk = yj(kk, Rk)) || void 0 === jk ? void 0 : jk.line
    }

    function Aj(kk, Rk) {
      const jk = yj(kk.code, Rk);
      if (!jk) return;
      const rk = kk.code.indexOf("\n", kk.code.indexOf("\n", jk.end) + 1),
        Yk = -1 === rk ? kk.code.length : rk;
      for (const [Qk, wk] of kk.closingBrace)
        if (Qk >= jk.end && Qk < Yk) return {
          from: Qk,
          to: wk
        }
    }

    function Cj(kk, Rk, jk, rk) {
      const Yk = new Map;
      for (const wk of new Set([...rk, jk])) {
        const Rk = Aj(kk, wk);
        Rk && Yk.set(wk, Rk)
      }
      if (jk !== CR.i && !Yk.has(jk)) return;
      const Qk = kk.logCalls.filter((kk => {
        if (null !== kk.literal && !Rk.startsWith(`"${kk.literal}`)) return !1;
        for (const [Rk, rk] of Yk)
          if (Rk !== jk && kk.pos > rk.from && kk.pos < rk.to) return !1;
        return !0
      }));
      return 1 === Qk.length ? Qk[0].line : void 0
    }

    function Ej(kk) {
      var Rk;
      const jk = kk.runs.at(-1);
      return "pending" === (null === jk || void 0 === jk ? void 0 : jk.verdict) ? null : null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : 0
    }

    function Gj(kk, Rk) {
      return "notStarted" === kk.kind || "notStarted" !== (null === Rk || void 0 === Rk ? void 0 : Rk.verdict) && ("error" === kk.kind || "log" === kk.kind)
    }

    function Lj(kk, Rk, jk) {
      const rk = (0, CR.m)(kk.kind);
      return {
        line: Rk,
        kind: rk ? "error" : "log",
        anchor: jk,
        ...void 0 !== kk.callback ? {
          callback: kk.callback
        } : {},
        text: rk ? (0, Yj.c)(kk.text).text : kk.text,
        raw: kk.text,
        count: kk.count,
        lastAt: kk.lastAt,
        emptyValue: rk && /\b(?:undefined|null)\b/.test(kk.text),
        entryIds: [kk.id]
      }
    }

    function Dj(kk) {
      return ("error" === kk.kind ? 2 : 0) + ("line" === kk.anchor ? 1 : 0)
    }

    function bj(kk, Rk, jk, rk) {
      var Yk;
      const Qk = kk.runs.at(-1),
        wk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.callbacks) && void 0 !== Yk ? Yk : [],
        Tk = new Map,
        ck = kk => {
          const Rk = Tk.get(kk.line);
          Tk.set(kk.line, Rk ? function(kk, Rk) {
            const [jk, rk] = Dj(Rk) > Dj(kk) || Dj(Rk) === Dj(kk) && Rk.lastAt >= kk.lastAt ? [Rk, kk] : [kk, Rk];
            return {
              ...jk,
              count: jk.kind === rk.kind ? jk.count + rk.count : jk.count,
              lastAt: Math.max(jk.lastAt, rk.lastAt),
              entryIds: [...jk.entryIds, ...rk.entryIds]
            }
          }(Rk, kk) : kk)
        };
      let yk;
      for (const Uk of function(kk) {
          const Rk = Ej(kk);
          return kk.entries.filter((kk => kk.runId === Rk))
        }(kk)) {
        if (!Gj(Uk, Qk) || !((0, CR.m)(Uk.kind) ? rk.errors : rk.logs)) continue;
        if (Uk.location) {
          Uk.location.path === Rk && ck(Lj(Uk, Uk.location.line, "line"));
          continue
        }
        const kk = Uk.codeBlock && Rk === OR.c ? CR.i : Uk.callback;
        if (void 0 === kk) continue;
        if ("log" === Uk.kind) {
          yk ??= cj(jk);
          const Rk = Cj(yk, Uk.text, kk, wk);
          void 0 !== Rk && ck(Lj(Uk, Rk, "line"));
          continue
        }
        const Yk = kk === CR.i ? void 0 : Uj(jk, kk);
        void 0 !== Yk && ck(Lj(Uk, Yk, "callback"))
      }
      return [...Tk.values()].sort(((kk, Rk) => kk.line - Rk.line))
    }

    function Bj(kk, Rk) {
      return (0, cR.v)(BR.i.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${kk}`, Rk)
    }

    function Ij(kk, Rk, jk) {
      const rk = document.createElement(kk);
      return rk.className = Rk, jk.appendChild(rk), rk
    }
    class dj {
      constructor(kk) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const Rk = Ij("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = Ij("strong", "cm-codeNotePopoverTitle", Rk);
        const jk = Ij("button", "cm-codeNotePopoverClose", Rk);
        jk.type = "button", jk.textContent = "\xd7", jk.setAttribute("aria-label", Bj("close")), jk.addEventListener("mousedown", (kk => {
          kk.preventDefault()
        })), jk.addEventListener("click", kk), this.value = Ij("pre", "cm-codeNotePopoverValue", this.dom), this.count = Ij("div", "cm-codeNotePopoverCount", this.dom), this.where = Ij("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Ij("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = Bj("stale"), this.raw = Ij("details", "cm-codeNotePopoverRaw", this.dom), Ij("summary", "", this.raw).textContent = Bj("raw"), this.rawText = Ij("pre", "", this.raw)
      }
      show(kk) {
        var Rk;
        const jk = "error" === kk.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", jk), this.title.textContent = jk ? kk.text : Bj("logTitle"), this.value.hidden = jk, this.value.textContent = jk ? "" : kk.text, this.count.hidden = kk.count < 2, this.count.textContent = Bj(jk ? "happened" : "printed", {
          count: String(kk.count)
        }), this.where.textContent = Bj(function(kk) {
          return "log" === kk.kind ? "whereLog" : "callback" === kk.anchor ? "whereCallback" : kk.emptyValue ? "whereEmpty" : "whereLine"
        }(kk), {
          callback: null !== (Rk = kk.callback) && void 0 !== Rk ? Rk : ""
        }), this.stale.hidden = !kk.stale, this.raw.hidden = !jk || kk.raw === kk.text, this.rawText.textContent = kk.raw
      }
    }
    const lj = 3,
      Sj = 250,
      qj = new WeakMap,
      nj = pk.F.define(),
      Kj = pk.F.define();

    function aj(kk, Rk, jk) {
      return Rk.notes.flatMap((rk => {
        const Yk = function(kk, Rk, jk) {
          if (jk < 1 || jk > kk.lines) return null;
          const {
            from: rk,
            to: Yk
          } = kk.line(jk);
          return {
            pos: Rk.mapPos(rk, 1),
            stale: !1 !== Rk.touchesRange(rk, Yk)
          }
        }(Rk.ran, Rk.changes, rk.line);
        return Yk ? [{
          ...rk,
          path: kk,
          lineNow: jk.lineAt(Yk.pos).number,
          stale: Yk.stale || Rk.lostEdits
        }] : []
      }))
    }

    function pj(kk) {
      return JSON.stringify(kk.map((kk => {
        let {
          line: Rk,
          kind: jk,
          anchor: rk,
          count: Yk,
          text: Qk
        } = kk;
        return [Rk, jk, rk, Yk, Qk]
      })))
    }
    class zj extends zk.q {
      constructor(kk, Rk) {
        super(), this.note = kk, this.toggle = Rk
      }
      eq(kk) {
        const [Rk, jk] = [this.note, kk.note];
        return Rk.line === jk.line && Rk.kind === jk.kind && Rk.anchor === jk.anchor && Rk.text === jk.text && Rk.count === jk.count && Rk.stale === jk.stale
      }
      toDOM() {
        const {
          note: kk
        } = this, Rk = document.createElement("span");
        Rk.className = `cm-codeNoteChip cm-codeNote-${kk.kind}`, Rk.classList.toggle("cm-codeNoteSomewhere", "callback" === kk.anchor), Rk.classList.toggle("cm-codeNoteStale", kk.stale), Rk.setAttribute("role", "button"), Rk.title = kk.text;
        const jk = document.createElement("span");
        if (jk.className = "cm-codeNoteChipText", jk.textContent = function(kk) {
            return "log" === kk.kind ? kk.text : (0, Yj.c)(kk.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(kk), Rk.appendChild(jk), kk.count > 1) {
          const jk = document.createElement("span");
          jk.className = "cm-codeNoteChipCount", jk.textContent = `\xd7${kk.count}`, Rk.appendChild(jk)
        }
        return Rk.addEventListener("mousedown", (kk => {
          kk.preventDefault()
        })), Rk.addEventListener("click", (() => {
          this.toggle(kk.line)
        })), Rk
      }
    }
    class Fj extends zk.l {
      constructor(kk) {
        super(), this.note = kk
      }
      eq(kk) {
        var Rk, jk, rk, Yk, Qk, wk;
        return (null === (Rk = this.note) || void 0 === Rk ? void 0 : Rk.kind) === (null === (jk = kk.note) || void 0 === jk ? void 0 : jk.kind) && (null === (rk = this.note) || void 0 === rk ? void 0 : rk.anchor) === (null === (Yk = kk.note) || void 0 === Yk ? void 0 : Yk.anchor) && (null === (Qk = this.note) || void 0 === Qk ? void 0 : Qk.stale) === (null === (wk = kk.note) || void 0 === wk ? void 0 : wk.stale)
      }
      toDOM() {
        const kk = document.createElement("span"),
          {
            note: Rk
          } = this;
        return kk.className = Rk ? `cm-codeNoteDot cm-codeNote-${Rk.kind}` : "cm-codeNoteDot", kk.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Rk || void 0 === Rk ? void 0 : Rk.anchor)), kk.classList.toggle("cm-codeNoteStale", !0 === (null === Rk || void 0 === Rk ? void 0 : Rk.stale)), kk
      }
    }

    function Hj(kk, Rk, jk) {
      var rk;
      if (!Rk.errors && !Rk.logs) return [];
      const Yk = null !== (rk = qj.get(jk)) && void 0 !== rk ? rk : new Map;
      qj.set(jk, Yk);
      const Qk = pk.H.define({
          create(rk) {
            const Qk = jk.getState(),
              wk = Ej(Qk),
              Tk = Yk.get(kk),
              ck = {
                ran: rk.doc,
                changes: pk.ChangeSet.empty(rk.doc.length),
                lostEdits: !1
              };
            let yk = ck;
            Tk && Tk.runKey === wk && (yk = Tk.changes.apply(Tk.ran).eq(rk.doc) ? Tk : {
              ...ck,
              lostEdits: !0
            });
            const Uk = null === wk ? [] : bj(Qk, kk, yk.ran.toString(), Rk),
              Ak = {
                runKey: wk,
                ran: yk.ran,
                changes: yk.changes,
                lostEdits: yk.lostEdits,
                notes: Uk,
                openLine: null
              };
            return {
              ...Ak,
              placed: aj(kk, Ak, rk.doc)
            }
          },
          update(Rk, jk) {
            let rk = Rk;
            jk.docChanged && (rk = {
              ...rk,
              changes: rk.changes.compose(jk.changes)
            });
            for (const kk of jk.effects)
              if (kk.is(nj)) {
                const {
                  runKey: Rk,
                  notes: Yk
                } = kk.value, Qk = Rk !== rk.runKey;
                Qk && null !== rk.runKey && (rk = {
                  ...rk,
                  ran: jk.state.doc,
                  changes: pk.ChangeSet.empty(jk.state.doc.length),
                  lostEdits: !1
                }), rk = {
                  ...rk,
                  runKey: Rk,
                  notes: Yk,
                  openLine: Qk ? null : rk.openLine
                }
              } else kk.is(Kj) && (rk = {
                ...rk,
                openLine: kk.value
              });
            return rk === Rk ? Rk : {
              ...rk,
              placed: aj(kk, rk, jk.state.doc)
            }
          },
          provide: kk => zk.cb.compute([kk], (Rk => {
            const {
              openLine: jk,
              placed: rk
            } = Rk.field(kk), Yk = rk.find((kk => kk.line === jk));
            return Yk ? {
              pos: Rk.doc.line(Yk.lineNow).to,
              above: !1,
              create: Tk(Yk.line)
            } : null
          }))
        }),
        wk = new Map;

      function Tk(kk) {
        let Rk = wk.get(kk);
        return Rk || (Rk = Rk => {
          const jk = new dj((() => {
              Rk.dispatch({
                effects: Kj.of(null)
              })
            })),
            rk = Rk => {
              const rk = Rk.field(Qk).placed.find((Rk => Rk.line === kk));
              rk && jk.show(rk)
            };
          return rk(Rk.state), {
            dom: jk.dom,
            update: kk => {
              rk(kk.state)
            }
          }
        }, wk.set(kk, Rk)), Rk
      }
      const ck = zk.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.VR = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = kk => {
            const Rk = this.view.state.field(Qk).openLine;
            this.view.dispatch({
              effects: Kj.of(Rk === kk ? null : kk)
            })
          }, this.VR = this.chips(), this.unsubscribe = jk.subscribe((() => {
            this.schedule()
          }))
        }
        update(Rk) {
          const jk = Rk.state.field(Qk);
          (Rk.docChanged || Rk.viewportChanged || Rk.startState.field(Qk) !== jk) && (this.VR = this.chips()), Rk.docChanged && this.schedule(), Yk.set(kk, jk)
        }
        destroy() {
          var kk;
          window.clearTimeout(null !== (kk = this.timer) && void 0 !== kk ? kk : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: kk
          } = this.view, Rk = [... function(kk, Rk, jk) {
            const rk = kk.filter(Rk).sort(((kk, Rk) => Dj(Rk) - Dj(kk) || kk.line - Rk.line));
            return new Set(rk.slice(0, jk))
          }(kk.field(Qk).placed, (Rk => {
            const {
              from: jk,
              to: rk
            } = kk.doc.line(Rk.lineNow);
            return this.view.hjk.some((kk => kk.from <= rk && kk.to >= jk))
          }), lj)].map((Rk => zk.c.widget({
            widget: new zj(Rk, this.toggle),
            side: 1
          }).range(kk.doc.line(Rk.lineNow).to)));
          return zk.c.set(Rk, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), Sj))
        }
        refresh() {
          const rk = jk.getState(),
            Yk = Ej(rk),
            wk = this.view.state.field(Qk),
            Tk = Yk !== wk.runKey && null !== wk.runKey ? this.view.state.doc : wk.ran,
            ck = null === Yk ? [] : bj(rk, kk, Tk.toString(), Rk);
          Yk === wk.runKey && pj(ck) === pj(wk.notes) || this.view.dispatch({
            effects: nj.of({
              runKey: Yk,
              notes: ck
            })
          })
        }
      }, {
        provide: kk => zk.h.VR.of((Rk => {
          var jk, rk;
          return null !== (jk = null === (rk = Rk.plugin(kk)) || void 0 === rk ? void 0 : rk.VR) && void 0 !== jk ? jk : zk.c.none
        }))
      });
      return [Qk, ck, (0, zk.y)({
        class: "cm-codeNotesGutter",
        markers: kk => {
          const {
            doc: Rk
          } = kk.state, jk = kk.state.field(Qk).placed.map((kk => new Fj(kk).range(Rk.line(kk.lineNow).from)));
          return pk.A.of(jk, !0)
        },
        initialSpacer: () => new Fj(null),
        domEventHandlers: {
          mousedown: (kk, Rk, jk) => {
            const rk = ((kk, Rk) => {
              const {
                placed: jk,
                openLine: rk
              } = kk.state.field(Qk), Yk = jk.find((kk => kk.lineNow === Rk));
              return !!Yk && (kk.dispatch({
                effects: Kj.of(rk === Yk.line ? null : Yk.line)
              }), !0)
            })(kk, kk.state.doc.lineAt(Rk.from).number);
            return rk && jk.preventDefault(), rk
          }
        }
      })]
    }
    var Zj = jk(42470);

    function oj(kk, Rk, jk) {
      const rk = jk || "\n",
        Yk = kk.getSourceFile(Rk);
      (null === Yk || void 0 === Yk ? void 0 : Yk.text) !== rk && (Yk && kk.deleteFile(Rk), kk.createFile(Rk, rk))
    }
    const tj = new WeakMap;

    function Xj(kk, Rk) {
      let jk;
      const rk = new Map;
      return Yk => {
        var Qk, wk, Tk;
        null === (Qk = jk) || void 0 === Qk || Qk.disconnect(), jk = new Jj;
        const ck = jk.whenVisible,
          yk = kk.languageService.getCompletionsAtPosition(Rk, Yk.pos, {}),
          Uk = kk.getSourceFile(Rk);
        if (!yk) return {
          from: Yk.pos,
          options: []
        };
        let Ak = null !== (wk = null === (Tk = yk.optionalReplacementSpan) || void 0 === Tk ? void 0 : Tk.start) && void 0 !== wk ? wk : Yk.pos;
        if (!yk.optionalReplacementSpan) {
          const kk = Yk.state.doc.sliceString(0, Yk.pos);
          for (; Ak > 0 && /[\w$]/.test(kk[Ak - 1]);) Ak--
        }
        const Ck = yk.entries.filter((kk => kk.kind !== Lk().ScriptElementKind.warning));
        return {
          from: Ak,
          options: Ck.map((jk => {
            var Qk, wk, Tk, yk;
            const Ck = null !== (Qk = null === (wk = jk.replacementSpan) || void 0 === wk ? void 0 : wk.start) && void 0 !== Qk ? Qk : Ak,
              Ek = jk.replacementSpan ? jk.replacementSpan.start + jk.replacementSpan.length : Yk.pos,
              Gk = null !== (Tk = jk.insertText) && void 0 !== Tk ? Tk : jk.name;
            let Dk;
            const bk = () => (Dk || kk.getSourceFile(Rk) !== Uk || (Dk = kk.languageService.getCompletionEntryDetails(Rk, Yk.pos, jk.name, {}, jk.source, {}, jk.data)), Dk),
              Bk = {
                label: jk.name,
                info: () => {
                  var kk;
                  const Rk = Lk().displayPartsToString(null === (kk = bk()) || void 0 === kk ? void 0 : kk.documentation);
                  return Rk ? document.createTextNode(Rk) : null
                },
                apply: kk => {
                  kk.dispatch({
                    changes: {
                      from: Ck,
                      to: Ek,
                      insert: Gk
                    },
                    selection: {
                      anchor: Ck + Gk.length
                    }
                  })
                }
              };
            return tj.set(Bk, {
              details: bk,
              whenVisible: ck,
              knownType: rk,
              typeKey: `${jk.name}\0${null!==(yk=jk.source)&&void 0!==yk?yk:""}`
            }), Bk
          }))
        }
      }
    }
    const xj = {
      position: 80,
      render(kk) {
        const Rk = tj.get(kk);
        if (!Rk) return null;
        const jk = document.createElement("span");
        return jk.className = "cm-completionDetail", jk.textContent = Rk.knownType.get(Rk.typeKey) || "\xa0", Rk.whenVisible(jk, (() => {
          const kk = Rk.details();
          if (kk) {
            const rk = Lk().displayPartsToString(kk.displayParts);
            Rk.knownType.set(Rk.typeKey, rk), jk.textContent = rk || "\xa0"
          }
        })), jk
      }
    };
    class Jj {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((kk => {
          for (const rk of kk) {
            var Rk, jk;
            if (rk.isIntersecting) null === (Rk = this.observer) || void 0 === Rk || Rk.unobserve(rk.target), null === (jk = this.callbacks.get(rk.target)) || void 0 === jk || jk()
          }
        })), this.whenVisible = (kk, Rk) => {
          this.observer ? (this.callbacks.set(kk, Rk), this.observer.observe(kk)) : Rk()
        }
      }
      disconnect() {
        var kk;
        null === (kk = this.observer) || void 0 === kk || kk.disconnect()
      }
    }
    var Nj = jk(1413);
    const vj = new Set(["(", "{", "[", "<"]),
      fj = new Set([")", "}", "]", ">"]),
      ij = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Vj(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function jk(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = [];
        for (const Yk of kk) {
          let kk;
          kk = "punctuation" === Yk.kind ? ij.text : "parameterName" === Yk.kind ? ij.parameterName : Rk, rk.push({
            str: Yk.text,
            style: {
              color: kk,
              opacity: jk ? .5 : void 0
            }
          })
        }
        return rk
      }
      const rk = [];
      if (rk.push(...jk(kk.prefixDisplayParts, ij.text)), kk.parameters.length > 0) {
        rk.push("\n");
        for (let Yk = 0; Yk < kk.parameters.length; Yk++) {
          const Qk = kk.parameters[Yk];
          rk.push("\t"), rk.push(...jk(Qk.displayParts, ij.parameter, null !== Rk && Yk !== Rk)), rk.push("\n")
        }
      }
      return rk.push(...jk(kk.suffixDisplayParts, ij.suffix)), kk.documentation && (rk.push("\n\n"), rk.push(...jk(kk.documentation, ij.docs))), rk
    }
    var sj = function(kk) {
      return kk[kk.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", kk[kk.DuplicateIdentifier = 2300] = "DuplicateIdentifier", kk
    }(sj || {});
    const uj = new Set([sj.DuplicateIdentifier]),
      Pj = new Set([sj.VariableDefinedElsewhere]),
      mj = new Set([]),
      hj = "/index.js";

    function gj(kk) {
      return "/" + kk
    }

    function ej(kk) {
      return !!kk && ((0, lk.q)(kk) || (0, lk.n)(kk))
    }

    function Wj(kk, Rk, jk) {
      return () => {
        let rk = [...Rk.languageService.getSemanticDiagnostics(jk), ...Rk.languageService.getSyntacticDiagnostics(jk)];
        return rk = rk.filter((kk => !(0, nk.B)(kk.start) && !(0, nk.B)(kk.length) && !uj.has(kk.code))), kk || (rk = rk.filter((kk => !Pj.has(kk.code)))), rk.map((kk => ({
          from: kk.start,
          to: kk.start + kk.length,
          message: "string" === typeof kk.messageText ? kk.messageText : kk.messageText.messageText,
          severity: mj.has(kk.code) ? "warning" : "error"
        })))
      }
    }

    function Oj(kk) {
      return Rk => {
        const jk = document.createElement("div");
        jk.className = "CodeEditorTooltip";
        let rk = !1;
        return queueMicrotask((() => {
          rk || (Tk.render((0, Nj.jsx)(Ck.e, {
            text: kk
          }), jk), Rk.requestMeasure())
        })), {
          dom: jk,
          destroy() {
            rk = !0, queueMicrotask((() => {
              Tk.unmountComponentAtNode(jk)
            }))
          }
        }
      }
    }

    function Mj(kk, Rk, jk) {
      return rk => {
        var Yk;
        if (!Rk) return [];
        const Qk = null === (Yk = rk.selection.AC[0]) || void 0 === Yk ? void 0 : Yk.head;
        if (void 0 === Qk) return [];
        const wk = kk.languageService.getSignatureHelpItems(jk, Qk, {});
        if (!wk || !wk.items.length) return [];
        const Tk = wk.applicableSpan.start - wk.items[0].prefixDisplayParts.map((kk => kk.text)).join("").length,
          ck = wk.applicableSpan.start,
          yk = rk.doc.lineAt(Qk),
          Uk = yk.from,
          Ak = Math.min(yk.to, Qk);
        let Ck, Ek;
        return Tk < Uk ? (Ck = Uk, Ek = Ak) : (Ck = Tk, Ek = ck), [{
          pos: Ck,
          end: Ek,
          above: !1,
          create: Oj(Vj(wk.items[0], wk.argumentIndex))
        }]
      }
    }

    function kr(kk, Rk) {
      return (jk, rk, Yk) => {
        const Qk = kk.languageService.getQuickInfoAtPosition(Rk, rk);
        if (!Qk) return [];
        const wk = Qk.textSpan.start,
          Tk = Qk.textSpan.start + Qk.textSpan.length;
        if (rk < wk || rk >= Tk) return [];
        if (Qk.kind === Lk().ScriptElementKind.memberFunctionElement || Qk.kind === Lk().ScriptElementKind.variableElement && "declare" === Qk.kindModifiers) {
          const kk = Qk.displayParts.findIndex((kk => "space" === kk.kind)); - 1 !== kk && (Qk.displayParts = Qk.displayParts.slice(kk));
          const Rk = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            jk = Qk.displayParts.findIndex((kk => "punctuation" === kk.kind && "(" === kk.text)); - 1 !== jk && (Rk.prefixDisplayParts = Qk.displayParts.slice(0, jk + 1), Qk.displayParts = Qk.displayParts.slice(jk + 1));
          const rk = Qk.displayParts.findLastIndex((kk => "punctuation" === kk.kind && ")" === kk.text)); - 1 !== rk && (Rk.suffixDisplayParts = Qk.displayParts.slice(rk), Qk.displayParts = Qk.displayParts.slice(0, rk));
          let Yk = 0,
            ck = [];
          for (const wk of Qk.displayParts)
            if (vj.has(wk.text) ? Yk++ : fj.has(wk.text) && Yk--, "lineBreak" !== wk.kind) {
              if ("space" === wk.kind) {
                if (0 === ck.length) continue;
                ck.push({
                  kind: "space",
                  text: " "
                })
              } else ck.push(wk);
              0 === Yk && "," === wk.text && (Rk.parameters.push({
                displayParts: ck
              }), ck = [])
            } return ck.length > 0 && Rk.parameters.push({
            displayParts: ck
          }), Rk.documentation = Qk.documentation, [{
            pos: wk,
            end: Tk,
            above: !0,
            create: Oj(Vj(Rk))
          }]
        }
        const ck = [];
        for (const kk of Qk.displayParts) ck.push({
          str: kk.text,
          style: {
            color: ij.text
          }
        });
        if (Qk.documentation) {
          ck.push("\n\n");
          for (const kk of Qk.documentation) ck.push({
            str: kk.text,
            style: {
              color: ij.docs
            }
          })
        }
        return [{
          pos: wk,
          end: Tk,
          above: !0,
          create: Oj(ck)
        }]
      }
    }
    const Rr = {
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
      semicolons: Lk().SemicolonPreference.Insert
    };
    const jr = Qk.l.define(),
      rr = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Yr(kk) {
      let {
        isLobbyCode: Rk,
        code: jk,
        onChange: Tk,
        canEditCode: Ck,
        setTemporaryMessage: Gk,
        onEscape: nk,
        showTooltips: mk,
        lightMode: hk,
        collabState: ek,
        onRemoteDocChange: Wk,
        files: Ok,
        activePath: Mk,
        pluginName: RR,
        pluginFile: jR,
        pluginSource: rR,
        setActiveDocReplacer: QR,
        showAiHints: TR,
        canAiChangeCode: cR = Ck,
        consoleStore: UR
      } = kk;
      const [AR, CR] = (0, wk.useState)(null), ER = null === ek || void 0 === ek ? void 0 : ek.version, GR = null === ek || void 0 === ek ? void 0 : ek.clientID, LR = (0, wk.useRef)({
        isLobbyCode: Rk,
        files: Ok,
        code: jk,
        activePath: Mk
      }), DR = (0, wk.useRef)(Wk);
      DR.current = Wk;
      const bR = (0, wk.useRef)(null),
        BR = (0, wk.useRef)(ek);
      BR.current = ek;
      const lR = (0, wk.useRef)(null),
        SR = (0, wk.useRef)(null),
        qR = (0, wk.useRef)(null),
        nR = (0, wk.useRef)(nk);
      nR.current = nk;
      const KR = (0, wk.useRef)(jk);
      KR.current = jk;
      const aR = (0, wk.useRef)(rR);
      aR.current = rR;
      const [pR] = (0, Zj.y)(Zj.k), [zR] = (0, Zj.y)(Zj.s), [HR] = (0, Zj.y)(Zj.w), tR = function(kk, Rk, jk, rk) {
        return jk ? `/plugin-preview/${jk}/${null!==rk&&void 0!==rk?rk:"index.ts"}` : kk ? gj(null !== Rk && void 0 !== Rk ? Rk : dk.g) : hj
      }(Rk, Mk, RR, jR);
      (0, wk.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: kk,
            files: Rk,
            code: jk,
            activePath: rk
          } = LR.current, Yk = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Lk().ModuleKind.ESNext,
            moduleResolution: Lk().ModuleResolutionKind.Bundler,
            target: Lk().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Ik.h).map((kk => [kk.specifier, [kk.typesVfsPath]])))
            }
          }, Qk = new Map, wk = [];
          if (kk) {
            const kk = null !== Rk && void 0 !== Rk ? Rk : {
              [dk.g]: jk || "\n"
            };
            for (const [Rk, jk] of Object.entries(kk)) {
              const kk = gj(Rk);
              Qk.set(kk, jk || "\n"), wk.push(kk)
            }
            const Yk = gj(null !== rk && void 0 !== rk ? rk : dk.g);
            Qk.has(Yk) ? Qk.set(Yk, jk || "\n") : (Qk.set(Yk, jk || "\n"), wk.push(Yk)), Qk.set("/node_modules/@bloxd/index.d.ts", Uk.default), wk.push("/node_modules/@bloxd/index.d.ts");
            for (const Rk of Object.values(Ik.h)) {
              Qk.set(Rk.typesVfsPath, Rk.types), wk.push(Rk.typesVfsPath);
              for (const [kk, jk] of Object.entries(Rk.files)) {
                const rk = `/plugin-preview/${Rk.name}/${kk}`;
                Qk.set(rk, jk || "\n"), wk.push(rk)
              }
            }
          } else Qk.set(hj, jk || "\n"), wk.push(hj);
          Qk.set("/globals.d.ts", kk ? yk.b : ck.b), Qk.set("/lib.d.ts", Ak.c), wk.push("/globals.d.ts", "/lib.d.ts");
          const Tk = Ek.d(Qk),
            Ck = Ek.e(Tk, wk, Lk(), Yk);
          CR({
            ZA: Ck,
            fsMap: Qk
          })
        }()
      }), []), (0, wk.useEffect)((() => {
        var kk, rk;
        if (!AR || !Rk) return;
        const {
          ZA: Yk,
          fsMap: Qk
        } = AR;
        if (function(kk, Rk, jk) {
            const rk = new Set;
            for (const [Yk, Qk] of Object.entries(jk)) {
              const jk = gj(Yk);
              rk.add(jk);
              const wk = Qk || "\n";
              Rk.get(jk) !== wk && (Rk.set(jk, wk), oj(kk, jk, wk))
            }
            for (const Yk of [...Rk.keys()]) "/globals.d.ts" === Yk || "/lib.d.ts" === Yk || Yk.startsWith("/node_modules/") || Yk.startsWith("/plugin-preview/") || rk.has(Yk) || (Rk.delete(Yk), kk.getSourceFile(Yk) && kk.deleteFile(Yk))
          }(Yk, Qk, null !== Ok && void 0 !== Ok ? Ok : {
            [dk.g]: jk || "\n"
          }), RR) return void oj(Yk, tR, rR || "\n");
        const wk = null !== (kk = null === (rk = bR.current) || void 0 === rk ? void 0 : rk.state.doc.toString()) && void 0 !== kk ? kk : jk;
        oj(Yk, tR, wk || "\n")
      }), [Ok, Mk, AR, RR, rR, tR, jk, Rk]), (0, wk.useEffect)((() => {
        if (!AR) return;
        const {
          ZA: kk
        } = AR;
        oj(kk, tR, (RR ? rR : jk) || "\n")
      }), [jk, RR, rR, tR, AR]), (0, wk.useEffect)((() => () => {
        SR.current && (SR.current(), SR.current = null)
      }), []), (0, wk.useEffect)((() => (QR(((kk, Rk) => {
        if (RR) return !1;
        const jk = bR.current,
          rk = BR.current,
          Yk = rk ? (0, lk.u)(rk.docKey) : null;
        if (!jk || !rk || lR.current !== rk.clientID || kk !== Yk) return !1;
        const Qk = jk.state.doc.toString();
        return Qk !== Rk && jk.dispatch({
          changes: {
            from: 0,
            to: Qk.length,
            insert: Rk
          }
        }), !0
      })), () => {
        bR.current = null, lR.current = null, QR(null)
      })), [QR, RR]);
      const XR = Rk ? RR ? null : null !== Mk && void 0 !== Mk ? Mk : dk.g : OR.c,
        xR = wR(bR, XR);
      yR(bR, Gk), (0, qk.e)("FormatCode", (() => {
        if (!AR || !bR.current || RR) return;
        const {
          ZA: kk,
          fsMap: jk
        } = AR, rk = kk.getSourceFile(tR).getFullText();
        let Yk = 0;
        if (Rk && Ok)
          for (const [Rk, Tk] of Object.entries(Ok)) Rk !== (null !== Mk && void 0 !== Mk ? Mk : dk.g) && (Yk += Tk.length);
        const Qk = function(kk, Rk, jk, rk, Yk) {
          const Qk = kk.languageService.getFormattingEditsForDocument(rk, Rr);
          if (!Qk.length) return Kk.b.error("Code is already formatted.");
          Qk.sort(((kk, Rk) => Rk.span.start - kk.span.start));
          let wk = kk.getSourceFile(rk).getFullText();
          for (const Tk of Qk) wk = wk.slice(0, Tk.span.start) + Tk.fT + wk.slice(Tk.span.start + Tk.span.length);
          return wk !== (jk ? (0, Sk.p)(wk, Yk) : (0, Sk.m)(wk)) ? Kk.b.error("Formatting the code will go beyond the character limit.") : Kk.b.value(wk)
        }(kk, 0, Rk, tR, Yk);
        if (Qk.isError()) return void Gk({
          message: Qk.asError().message,
          type: "warning"
        });
        const wk = Qk.getValue();
        wk && (bR.current.dispatch({
          changes: {
            from: 0,
            to: rk.length,
            insert: wk
          },
          selection: {
            anchor: wk.length
          }
        }), oj(kk, tR, wk), Tk(wk))
      }));
      const JR = (0, wk.useMemo)((() => {
        if (!AR) return [];
        const {
          ZA: kk,
          fsMap: jk
        } = AR;
        ! function(kk, Rk, jk, rk) {
          if (kk.getSourceFile(jk)) return;
          const Yk = rk || "\n";
          Rk.set(jk, Yk), kk.createFile(jk, Yk)
        }(kk, jk, tR, (RR ? aR.current : KR.current) || "\n");
        const wk = Rk && ej(RR ? null !== jR && void 0 !== jR ? jR : "index.ts" : Mk),
          Tk = [(0, Yk.e)({
            jsx: !1,
            typescript: wk
          }), Qk.h.highest(Qk.d.domEventHandlers({
            keydown: kk => (kk.stopPropagation(), !1)
          })), Qk.h.lowest(Qk.d.domEventHandlers({
            keydown: kk => "Escape" === kk.key && (nR.current(), !0)
          })), (0, rk.e)({
            override: [Xj(kk, tR)],
            addToOptions: [xj]
          }), zk.m.fromClass(class {
            constructor(kk) {
              this.view = kk, this.timeout = null, this.scheduleParse()
            }
            update(kk) {
              (kk.docChanged || kk.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const kk = this.view.viewport.to;
                (0, vk.cb)(this.view.state, kk) || (0, vk.M)(this.view, kk, fk) || this.scheduleParse()
              }), ik))
            }
          }), ...kR, ...YR, Qk.d.lineWrapping, Qk.o.define({
            create: Mj(kk, mk, tR),
            update(Rk, jk) {
              const rk = jk.effects.some((kk => kk.is(jr)));
              return jk.docChanged || jk.selection || rk ? (oj(kk, tR, jk.state.doc.toString()), Mj(kk, mk, tR)(jk.state)) : Rk
            },
            provide: kk => Qk.w.computeN([kk], (Rk => Rk.field(kk)))
          }), (0, Qk.t)(kr(kk, tR)), (0, bk.d)(Wj(Rk, kk, tR)), Qk.r.fromClass(class {
            constructor(kk) {
              this.view = kk, this.searchPanel = null
            }
            update(kk) {
              const Rk = kk.view.dom.querySelector(".cm-search");
              if (Rk !== this.searchPanel) {
                if (this.searchPanel = Rk, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (kk => {
                  "Escape" === kk.key && (0, Dk.b)(this.view), kk.stopPropagation()
                }))
              }
            }
          })];
        var ck;
        Rk && !RR && HR && Tk.push((ck = {
          source: Xk.f,
          now: Date.now,
          translate: IR,
          plainWords: dR
        }, [FR.init((() => ZR(ck))), oR(ck), NR(ck)])), TR && !RR && Tk.push(rj(Rk ? null !== Mk && void 0 !== Mk ? Mk : dk.g : OR.c, cR)), UR && !RR && Tk.push(Hj(Rk ? null !== Mk && void 0 !== Mk ? Mk : dk.g : OR.c, {
          errors: pR,
          logs: zR
        }, UR));
        const yk = BR.current;
        if (yk && !RR) {
          Tk.push(... function(kk, Rk, jk, rk, Yk) {
            let Qk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const wk = (0, lk.u)(jk),
              Tk = zk.m.fromClass(class {
                constructor(kk) {
                  this.view = kk, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = Zk.l.subscribe("codeCollab", (kk => {
                    kk.docKey === wk && kk.type === lk.g.Updates && (kk.updates ? this.applyUpdates(kk.updates) : this.pull())
                  })), this.runToken = Zk.l.subscribe("codeCollabRun", (kk => {
                    kk.docKey === wk && (this.queuedRuns.push({
                      runId: kk.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, ak.k)(this.view.state).length > 0) return;
                  const kk = Date.now() - Xk.c / 2;
                  for (const {
                      runId: Rk,
                      queuedAt: jk
                    }
                    of this.queuedRuns) jk >= kk && Fk.gameBridge.send("sendCodeCollab", {
                    HY: lk.e.Run,
                    ZY: wk,
                    oY: Rk
                  });
                  this.queuedRuns = []
                }
                applyUpdates(kk) {
                  const Rk = JSON.parse(kk).map((kk => ({
                    clientID: kk.clientID,
                    changes: pk.ChangeSet.fromJSON(kk.changes)
                  })));
                  Rk.length > 0 && (this.view.dispatch((0, ak.h)(this.view.state, Rk)), Yk && Yk(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(kk) {
                  Qk && (kk.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const kk = (0, ak.k)(this.view.state);
                  if (this.pushing || !kk.length) return;
                  const Rk = Date.now() - this.lastPushTime;
                  if (Rk < Nk) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Nk - Rk)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), xk);
                  const jk = (0, ak.f)(this.view.state),
                    Yk = kk.map((kk => ({
                      clientID: kk.clientID,
                      changes: kk.changes.toJSON()
                    }))),
                    Qk = JSON.stringify(Yk);
                  Qk.length <= lk.i ? Fk.gameBridge.send("sendCodeCollab", {
                    HY: lk.e.Push,
                    ZY: wk,
                    oY: jk,
                    xY: Qk
                  }) : (0, tk.postJsonWithMetricsCookiesAndJsonResponse)(`${rk.gsUrl}/code/collab-push`, Hk.i["collab-push"].toBuffer({
                    gameNameWithVariation: rk.gameNameWithVariation,
                    lobbyName: rk.lobbyName,
                    docKey: wk,
                    version: jk,
                    updates: Qk
                  }), {
                    retries: 0
                  }).catch((kk => {
                    console.error("[CodeCollab] HTTP push failed", kk)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const kk = (0, ak.f)(this.view.state);
                  (0, tk.postJsonWithMetricsCookiesAndJsonResponse)(`${rk.gsUrl}/code/collab-pull`, Hk.i["collab-pull"].toBuffer({
                    gameNameWithVariation: rk.gameNameWithVariation,
                    lobbyName: rk.lobbyName,
                    docKey: wk,
                    fromVersion: kk
                  }), {
                    retries: 1
                  }).then((kk => {
                    this.destroyed || (kk.fullDoc ? Zk.l.EA("codeCollabRejoin", {
                      docKey: wk,
                      doc: kk.fullDoc,
                      version: kk.version
                    }) : this.applyUpdates(kk.updates))
                  })).catch((kk => {
                    console.error("[CodeCollab] Pull failed", kk)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const kk = Date.now();
                  if (kk - this.lastCursorSent < Jk) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Jk)));
                  this.lastCursorSent = kk;
                  const Rk = this.view.state.selection.main;
                  Fk.gameBridge.send("sendCodeCollab", {
                    HY: lk.e.Cursor,
                    ZY: wk,
                    fY: Rk.anchor,
                    iY: Rk.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Zk.l.unsubscribe(this.subToken), Zk.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ak.c)({
              startVersion: kk,
              clientID: Rk
            }), Tk]
          }(ER, GR, yk.docKey, yk.httpConfig, (kk => {
            var Rk;
            null === (Rk = DR.current) || void 0 === Rk || Rk.call(DR, kk)
          }), Ck));
          const kk = function(kk, Rk) {
            const jk = (0, lk.u)(kk);
            return {
              extensions: [gk],
              connect(kk) {
                if (Rk) {
                  const jk = Rk.map((kk => sk.of({
                    playerId: kk.playerId,
                    playerName: kk.playerName,
                    colour: kk.colour,
                    anchor: kk.anchor,
                    head: kk.head,
                    lastMoved: Date.now()
                  })));
                  jk.length > 0 && kk.dispatch({
                    effects: jk
                  })
                }
                const rk = Zk.l.subscribe("codeCollab", (Rk => {
                    if (Rk.docKey === jk)
                      if (Rk.type === lk.g.RemoteCursor) kk.dispatch({
                        effects: sk.of({
                          playerId: Rk.playerId,
                          playerName: Rk.playerName,
                          colour: Rk.colour,
                          anchor: Rk.anchor,
                          head: Rk.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Rk.type === lk.g.Presence) {
                      const jk = JSON.parse(Rk.peers),
                        rk = new Set(jk.map((kk => kk.playerId))),
                        Yk = kk.state.field(gk),
                        Qk = [];
                      for (const [kk] of Yk.cursors) rk.has(kk) || Qk.push(uk.of(kk));
                      Qk.length > 0 && kk.dispatch({
                        effects: Qk
                      })
                    }
                  })),
                  Yk = setInterval((() => {
                    kk.dom.isConnected ? kk.dispatch({
                      effects: Pk.of(Date.now())
                    }) : clearInterval(Yk)
                  }), Vk);
                return () => {
                  Zk.l.unsubscribe(rk), clearInterval(Yk)
                }
              }
            }
          }(yk.docKey, yk.existingCursors);
          Tk.push(...kk.extensions), qR.current = kk.connect
        } else qR.current = null;
        return Tk
      }), [Rk, AR, mk, ER, GR, tR, Mk, RR, jR, Ck, TR, cR, pR, zR, HR, UR]);
      if (!AR || !ek && !RR) return (0, Nj.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Nj.jsx)(Bk.c, {})
      });
      const vR = RR ? `plugin-${RR}-${null!==jR&&void 0!==jR?jR:"index.ts"}` : ek ? `collab-${ek.clientID}` : `local-${Rk}`;
      return (0, Nj.jsx)(Qk.s, {
        value: RR ? null !== rR && void 0 !== rR ? rR : "" : jk,
        onChange: Tk,
        extensions: JR,
        className: "CodeEditorContent",
        theme: hk ? WR : "dark",
        editable: Ck && !RR,
        basicSetup: rr,
        onCreateEditor: kk => {
          var Rk;
          bR.current = kk, lR.current = null !== (Rk = null === ek || void 0 === ek ? void 0 : ek.clientID) && void 0 !== Rk ? Rk : null, xR(kk), SR.current && SR.current(), qR.current && (SR.current = qR.current(kk))
        }
      }, vR)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);