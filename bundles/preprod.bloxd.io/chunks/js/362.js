export const id = 362;
export const ids = [362];
export const modules = {
  55351: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => SX
    });
    var Xk = Ck(55360),
      Sk = Ck(55406),
      Tk = Ck(55411),
      wk = Ck(62),
      ik = Ck(83),
      Gk = Ck(55423),
      Vk = Ck(55432),
      Yk = Ck(8575),
      dk = Ck(55439),
      uk = Ck(2721),
      Kk = Ck(55444),
      Qk = Ck(55462),
      Jk = Ck.n(Qk),
      Pk = Ck(55417),
      xk = Ck(55420),
      ck = Ck(2019),
      Ak = Ck(43216),
      yk = Ck(758),
      Uk = Ck(4758),
      Rk = Ck(42396),
      lk = Ck(1994),
      pk = Ck(435),
      nk = Ck(1552),
      fk = Ck(55516),
      Zk = Ck(55367),
      ak = Ck(55372),
      qk = Ck(2756),
      bk = Ck(3644),
      rk = Ck(26),
      Mk = Ck(1420),
      jk = Ck(43308);
    const Lk = 1e4,
      zk = 250,
      hk = 250;
    var Dk = Ck(55392);
    const Ek = 50,
      sk = 100;
    const Ik = 2e3,
      tk = Zk.C.define(),
      Wk = Zk.C.define(),
      Hk = Zk.C.define();
    class vk extends ak.p {
      constructor(kk, ek, Ck) {
        super(), this.colour = kk, this.playerName = ek, this.showName = Ck
      }
      toDOM() {
        const kk = document.createElement("span");
        kk.className = "cm-remote-cursor-wrapper", kk.style.borderLeftColor = this.colour;
        const ek = document.createElement("span");
        if (ek.className = "cm-remote-cursor", ek.style.borderLeftColor = this.colour, kk.appendChild(ek), this.showName) {
          const ek = document.createElement("span");
          ek.className = "cm-remote-cursor-name", ek.style.backgroundColor = this.colour, ek.textContent = this.playerName, kk.appendChild(ek)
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

    function mk(kk, ek) {
      const Ck = [],
        Xk = [];
      for (const [, wk] of kk) {
        const kk = ek - wk.lastMoved < Ik;
        if (Ck.push({
            pos: wk.head,
            decoration: ak.c.widget({
              widget: new vk(wk.colour, wk.playerName, kk),
              side: 1
            })
          }), wk.anchor !== wk.head) {
          const kk = Math.min(wk.anchor, wk.head),
            ek = Math.max(wk.anchor, wk.head);
          Xk.push({
            from: kk,
            to: ek,
            decoration: ak.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${wk.colour}33`
              }
            })
          })
        }
      }
      const Sk = new Zk.w,
        Tk = [];
      for (const wk of Ck) Tk.push({
        bias: 1,
        deco: wk.decoration,
        from: wk.pos,
        to: wk.pos
      });
      for (const wk of Xk) Tk.push({
        bias: 0,
        deco: wk.decoration,
        from: wk.from,
        to: wk.to
      });
      Tk.sort(((kk, ek) => kk.from - ek.from || kk.deco.startSide - ek.deco.startSide || kk.bias - ek.bias));
      for (const wk of Tk) Sk.add(wk.from, wk.to, wk.deco);
      return Sk.finish()
    }
    const Ok = Zk.D.define({
      create: () => ({
        cursors: new Map,
        xe: ak.c.none
      }),
      update(kk, ek) {
        let Ck = kk.cursors,
          Xk = !1;
        if (ek.docChanged) {
          const kk = new Map;
          for (const [Xk, Sk] of Ck) kk.set(Xk, {
            ...Sk,
            anchor: ek.changes.mapPos(Sk.anchor, 1),
            head: ek.changes.mapPos(Sk.head, 1)
          });
          Ck = kk, Xk = !0
        }
        for (const Sk of ek.effects)
          if (Sk.is(tk)) {
            if (!Number.isInteger(Sk.value.anchor) || !Number.isInteger(Sk.value.head)) {
              console.warn(`Code Editor: ignored player ${Sk.value.playerId}'s cursor at ${Sk.value.anchor}-${Sk.value.head}`);
              continue
            }
            const Tk = ek.state.doc.length,
              wk = {
                ...Sk.value,
                anchor: Math.min(Sk.value.anchor, Tk),
                head: Math.min(Sk.value.head, Tk)
              };
            Ck === kk.cursors && (Ck = new Map(Ck)), Ck.set(wk.playerId, wk), Xk = !0
          } else Sk.is(Wk) ? Ck.has(Sk.value) && (Ck === kk.cursors && (Ck = new Map(Ck)), Ck.delete(Sk.value), Xk = !0) : Sk.is(Hk) && (Xk = !0);
        return Xk ? {
          cursors: Ck,
          xe: mk(Ck, Date.now())
        } : kk
      },
      provide: kk => ak.j.xe.from(kk, (kk => kk.xe))
    });
    const gk = Zk.C.define(),
      Nk = ak.c.mark({
        class: "CodeInsertFlash"
      }),
      Bk = Zk.D.define({
        create: () => ak.c.none,
        update(kk, ek) {
          let Ck = kk.map(ek.changes);
          for (const Xk of ek.effects) Xk.is(gk) && (Ck = Xk.value ? ak.c.set(Nk.range(Xk.value.from, Xk.value.to)) : ak.c.none);
          return Ck
        },
        provide: kk => ak.j.xe.from(kk)
      }),
      Fk = Zk.D.define({
        create: () => !1,
        update: (kk, ek) => kk || void 0 !== ek.annotation(Zk.J.userEvent) && !ek.annotation(Zk.J.remote)
      }),
      ke = [Bk, Fk];

    function ee(kk) {
      return kk.field(Fk)
    }
    const Ce = Zk.C.define(),
      Xe = ["CodeLineFlash", "CodeLineFlashAgain"].map((kk => ak.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${kk} 1500ms ease-out`
        }
      }))),
      Se = [Zk.D.define({
        create: () => ak.c.none,
        update(kk, ek) {
          let Ck = kk.map(ek.changes);
          for (const Xk of ek.effects)
            if (Xk.is(Ce)) {
              const kk = Xe[Ck.iter().value === Xe[0] ? 1 : 0];
              Ck = null === Xk.value ? ak.c.none : ak.c.set(kk.range(Xk.value))
            } return Ck
        },
        provide: kk => ak.j.xe.from(kk)
      }), ak.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.timer = void 0
        }
        update(kk) {
          kk.transactions.some((kk => kk.effects.some((kk => kk.is(Ce) && null !== kk.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: Ce.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      oe = 3e4;

    function Te(kk, ek) {
      const Ck = (0, wk.useRef)(null);
      (0, wk.useEffect)((() => {
        var kk;
        (null === (kk = Ck.current) || void 0 === kk ? void 0 : kk.path) !== ek && (Ck.current = null)
      }), [ek]);
      const Xk = kk => {
        var Xk;
        const Sk = Ck.current;
        if (null === kk || void 0 === kk || !kk.dom.isConnected || !Sk || Sk.path !== ek) return;
        Ck.current = null;
        const {
          od: wk
        } = Sk;
        if (wk && null !== wk.text && performance.now() - wk.at < oe) {
          const ek = function(kk, ek) {
            if (kk === ek) return null;
            const Ck = Math.min(kk.length, ek.length);
            let Xk = 0;
            for (; Xk < Ck && kk[Xk] === ek[Xk];) Xk++;
            let Sk = 0;
            for (; Sk < Ck - Xk && kk[kk.length - 1 - Sk] === ek[ek.length - 1 - Sk];) Sk++;
            return {
              from: Xk,
              to: kk.length - Sk,
              insert: ek.slice(Xk, ek.length - Sk)
            }
          }(kk.state.doc.toString(), wk.text);
          null !== ek && kk.dispatch({
            changes: ek,
            userEvent: wk.placed ? "input" : void 0
          })
        }
        const {
          doc: ik
        } = kk.state, Gk = ik.line(Math.min(Math.max(Sk.line, 1), ik.lines)), Vk = Gk.from + Math.min(null !== (Xk = Sk.column) && void 0 !== Xk ? Xk : 0, Gk.length), Yk = [Tk.b.scrollIntoView(Vk, {
          y: "center"
        }), ...wk ? [] : [Ce.of(Gk.from)]];
        kk.dispatch({
          selection: {
            anchor: Vk
          },
          effects: Yk,
          userEvent: null !== wk && void 0 !== wk && wk.placed ? "select" : void 0
        }), !1 !== (null === wk || void 0 === wk ? void 0 : wk.focused) && kk.focus()
      };
      return (0, lk.h)("CodeEditorGoToLine", (ek => {
        Ck.current = ek, Xk(kk.current)
      })), (0, lk.h)("CodeEditorKeepEdits", (() => {
        const Xk = kk.current;
        if (null === Xk || !Xk.dom.isConnected || null === ek) return;
        const {
          doc: Sk,
          selection: Tk
        } = Xk.state, {
          head: wk
        } = Tk.main, ik = Sk.lineAt(wk), Gk = {
          text: (0, fk.j)(Xk.state).length > 0 ? Sk.toString() : null,
          at: performance.now(),
          focused: Xk.hasFocus,
          placed: ee(Xk.state)
        };
        Ck.current = {
          path: ek,
          line: ik.number,
          column: wk - ik.from,
          od: Gk
        }
      })), kk => {
        var Sk;
        const Tk = Ck.current;
        !1 === (null === Tk || void 0 === Tk || null === (Sk = Tk.od) || void 0 === Sk ? void 0 : Sk.focused) && Tk.path === ek || kk.focus(), Xk(kk)
      }
    }
    var we = Ck(6025),
      ie = Ck(1510);

    function Ge(kk, ek) {
      const {
        t: Ck
      } = (0, ie.D)();
      (0, lk.h)("CodeEditorInsertText", (Xk => {
        let {
          text: Sk,
          focus: Tk
        } = Xk;
        const wk = kk.current,
          ik = null !== wk && void 0 !== wk && wk.dom.isConnected ? function(kk, ek) {
            if (!ee(kk)) return null;
            const {
              from: Ck,
              to: Xk
            } = kk.selection.main, Sk = Ck + ek.length;
            return {
              changes: {
                from: Ck,
                to: Xk,
                insert: ek
              },
              selection: {
                anchor: Sk
              },
              effects: [ak.j.scrollIntoView(Sk, {
                y: "center"
              }), gk.of({
                from: Ck,
                to: Sk
              })],
              userEvent: "input"
            }
          }(wk.state, Sk) : null;
        null !== wk && null !== ik ? (wk.dispatch(ik), Tk && wk.focus(), setTimeout((() => {
          wk.dom.isConnected && wk.dispatch({
            effects: gk.of(null)
          })
        }), 1500)) : (0, we.k)(Sk).then((() => {
          ek({
            message: Ck("codeEditorWorld:pickCopied", {
              coords: Sk
            }),
            type: "success"
          })
        }), (kk => {
          console.error("Pick could not copy the coordinates", kk), ek({
            message: Ck("codeEditorWorld:pickPlaceCursor", {
              coords: Sk
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Ve = Ck(43300);

    function Ye(kk, ek) {
      var Ck;
      if ("ExportDeclaration" === kk.name) {
        var Xk;
        const Ck = null !== (Xk = kk.getChild("FunctionDeclaration")) && void 0 !== Xk ? Xk : kk.getChild("VariableDeclaration");
        return Ck ? Ye(Ck, ek) : []
      }
      if ("FunctionDeclaration" === kk.name || "VariableDeclaration" === kk.name) return kk.getChildren("VariableDefinition");
      const Sk = "ExpressionStatement" === kk.name ? null === (Ck = kk.getChild("AssignmentExpression")) || void 0 === Ck ? void 0 : Ck.firstChild : null;
      return "VariableName" === (null === Sk || void 0 === Sk ? void 0 : Sk.name) ? [Sk] : "MemberExpression" === (null === Sk || void 0 === Sk ? void 0 : Sk.name) && "globalThis." === ek(Sk.from, Sk.from + 11) && Sk.lastChild ? [Sk.lastChild] : []
    }
    var de = Ck(43196);
    const ue = 3e3;

    function Ke(kk) {
      return kk >= 10 ? 5 * Math.round(kk / 5) : Math.max(1, Math.round(kk))
    }

    function Qe(kk) {
      return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
    }

    function Je(kk) {
      const ek = Math.floor(kk / 1e3);
      return ek < 60 ? {
        unit: "s",
        count: ek
      } : {
        unit: "min",
        count: Math.floor(ek / 60)
      }
    }
    var Pe = Ck(10326),
      xe = Ck(1554);

    function ce(kk, ek) {
      return (0, ie.x)(xe.e.get().getCurrentLanguageCode(), kk, ek)
    }

    function Ae() {
      return xe.e.get().getCurrentLanguageCode() === xe.d.ENGLISH ? Pe.r : new Map
    }

    function ye(kk, ek) {
      let {
        agoMs: Ck
      } = kk;
      if (null === Ck || Ck < 1e3) return ek("codeEditorWhatRan:justNow");
      const {
        unit: Xk,
        count: Sk
      } = Je(Ck);
      return ek("s" === Xk ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Sk)
      })
    }

    function Ue(kk, ek) {
      let {
        errors: Ck
      } = kk;
      return 1 === Ck ? ek("codeEditorConsole:activityErrorsOne") : ek("codeEditorConsole:activityErrors", {
        count: String(Ck)
      })
    }

    function Re(kk, ek) {
      let {
        ms: Ck
      } = kk;
      const Xk = Qe(Ck);
      return Xk < 1e3 ? ek("codeEditorWhatRan:msTotal", {
        ms: String(Xk)
      }) : ek("codeEditorWhatRan:secondsTotal", {
        seconds: (Xk / 1e3).toFixed(1)
      })
    }

    function le(kk, ek) {
      let Ck;
      return "waiting" === kk.state ? ek("codeEditorWhatRan:notYet") : (Ck = "running" === kk.state ? ek("codeEditorWhatRan:running", {
        count: String(Ke(kk.perSecond))
      }) : 1 === kk.runs ? ek("codeEditorWhatRan:ranOnce", {
        ago: ye(kk, ek)
      }) : ek("codeEditorWhatRan:ranTimes", {
        count: String(kk.runs),
        ago: ye(kk, ek)
      }), Ck = ek("codeEditorWhatRan:withTotal", {
        label: Ck,
        total: Re(kk, ek)
      }), kk.errors > 0 ? ek("codeEditorWhatRan:withErrors", {
        label: Ck,
        errors: Ue(kk, ek)
      }) : Ck)
    }

    function pe(kk, ek, Ck) {
      const Xk = Ck.get(kk);
      return void 0 === Xk ? ek("codeEditorWhatRan:waitsForUnknown") : ek("codeEditorWhatRan:waitsFor", {
        when: Xk
      })
    }
    const ne = 1e3,
      fe = 3e3,
      Ze = Zk.C.define(),
      ae = Zk.D.define({
        create: () => null,
        update(kk, ek) {
          for (const Ck of ek.effects) Ck.is(Ze) && (kk = Ck.value);
          return kk
        }
      });

    function qe(kk) {
      var ek;
      return JSON.stringify(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.map((kk => {
        let {
          callback: ek,
          state: Ck,
          runs: Xk,
          errors: Sk,
          ms: Tk,
          fresh: wk,
          perSecond: ik,
          agoMs: Gk
        } = kk;
        return [ek, Ck, Xk, Sk, Qe(Tk), wk, Ke(ik), null === Gk ? null : Je(Gk)]
      }))) && void 0 !== ek ? ek : null)
    }

    function be(kk) {
      var ek;
      let {
        source: Ck,
        now: Xk
      } = kk;
      const {
        activity: Sk,
        runs: Tk
      } = Ck.getState();
      return null === Sk || "notStarted" === (null === (ek = (0, Ve.k)(Tk)) || void 0 === ek ? void 0 : ek.verdict) ? null : function(kk, ek) {
        const Ck = Math.max(1, kk.windowMs / 1e3);
        return kk.callbacks.filter((kk => {
          let {
            callback: ek
          } = kk;
          return ek !== de.g
        })).map((kk => {
          let {
            callback: Xk,
            runs: Sk,
            recentRuns: Tk,
            errors: wk,
            ms: ik,
            lastRanAt: Gk
          } = kk;
          const Vk = null === Gk ? null : Math.max(0, ek - Gk),
            Yk = Tk / Ck;
          let dk = "waiting";
          return null !== Vk && (dk = Yk > 1 ? "running" : "ran"), {
            callback: Xk,
            state: dk,
            runs: Sk,
            errors: wk,
            ms: ik,
            fresh: null !== Vk && Vk <= ue,
            perSecond: Yk,
            agoMs: Vk
          }
        }))
      }(Sk, Xk())
    }

    function re(kk) {
      return ak.m.fromClass(class {
        constructor(ek) {
          this.view = ek, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = qe(ek.state.field(ae)), this.unsubscribe = kk.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), ne)
        }
        refresh() {
          let ek = be(kk);
          const Ck = this.view.state.field(ae);
          null === ek && null !== Ck ? (this.clearedAt ??= kk.now(), kk.now() - this.clearedAt < fe && (ek = Ck)) : this.clearedAt = null;
          const Xk = qe(ek);
          Xk !== this.shown && (this.shown = Xk, this.view.dispatch({
            effects: Ze.of(ek)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class Me extends ak.p {
      constructor(kk, ek) {
        super(), this.text = kk, this.className = ek
      }
      eq(kk) {
        return kk.text === this.text && kk.className === this.className
      }
      toDOM() {
        const kk = document.createElement("span");
        return kk.className = this.className, kk.textContent = this.text, kk
      }
    }
    class je extends ak.p {
      constructor(kk, ek) {
        super(), this.title = kk, this.text = ek
      }
      eq(kk) {
        return kk.title === this.title && kk.text === this.text
      }
      toDOM() {
        const kk = document.createElement("div");
        kk.className = "WhatRanWaitingBox";
        const ek = document.createElement("strong");
        return ek.textContent = this.title, kk.append(ek, ` ${this.text}`), kk
      }
    }

    function Le(kk) {
      let {
        state: ek,
        fresh: Ck,
        errors: Xk
      } = kk;
      return `WhatRan-${ek}${Ck?" WhatRanFresh":""}${Xk>0?" WhatRanErrors":""}`
    }

    function ze(kk, ek) {
      let {
        translate: Ck,
        plainWords: Xk
      } = ek;
      const Sk = kk.field(ae);
      if (null === Sk) return ak.c.none;
      const Tk = new Map(Sk.map((kk => [kk.callback, kk]))),
        wk = (ek, Ck) => kk.sliceDoc(ek, Ck),
        ik = Xk(),
        Gk = [];
      for (const {
          callback: Vk,
          from: Yk,
          to: dk
        }
        of
        function(kk, ek, Ck) {
          const Xk = new Map;
          for (let Sk = kk.topNode.firstChild; null !== Sk; Sk = Sk.nextSibling)
            for (const kk of Ye(Sk, ek)) {
              const Tk = ek(kk.from, kk.to);
              Ck.has(Tk) && (Xk.delete(Tk), Xk.set(Tk, {
                callback: Tk,
                from: Sk.from,
                to: Sk.to
              }))
            }
          return [...Xk.values()]
        }((0, Dk.bb)(kk), wk, new Set(Tk.keys()))) {
        const ek = Tk.get(Vk),
          Xk = Le(ek),
          Sk = ak.c.line({
            class: `WhatRanLine ${Xk}`
          }),
          wk = kk.doc.lineAt(Yk),
          uk = kk.doc.lineAt(dk);
        for (let Ck = wk.number; Ck <= uk.number; Ck++) Gk.push(Sk.range(kk.doc.line(Ck).from));
        const Kk = new Me(le(ek, Ck), `WhatRanLabel ${Xk}`);
        if (Gk.push(ak.c.widget({
            widget: Kk,
            side: 1
          }).range(wk.to)), "waiting" === ek.state) {
          const kk = new je(Ck("codeEditorWhatRan:waitingTitle"), pe(Vk, Ck, ik));
          Gk.push(ak.c.widget({
            widget: kk,
            block: !0,
            side: 2
          }).range(wk.to))
        }
      }
      return ak.c.set(Gk, !0)
    }

    function he(kk) {
      return Zk.D.define({
        create: ek => ze(ek, kk),
        update: (ek, Ck) => Ck.state.field(ae) !== Ck.startState.field(ae, !1) || Ck.docChanged || (0, Dk.bb)(Ck.state) !== (0, Dk.bb)(Ck.startState) ? ze(Ck.state, kk) : ek,
        provide: kk => ak.j.xe.from(kk)
      })
    }
    var De = Ck(55404);
    const Ee = "#e45649",
      se = "#383a42",
      Ie = "#696c77",
      te = "#986801",
      We = "#e5e5e6",
      He = "#fafafa",
      ve = "#eaeaeb",
      me = "#526fff",
      Oe = ak.j.theme({
        "&": {
          color: se,
          backgroundColor: He
        },
        ".cm-content": {
          caretColor: me
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: me
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: se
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
          backgroundColor: He,
          color: Ie,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: We
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: ve
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: ve,
          borderBottomColor: ve
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: We,
            color: se
          }
        }
      }, {
        dark: !1
      }),
      ge = Dk.c.define([{
        tag: De.j.keyword,
        color: "#a626a4"
      }, {
        tag: [De.j.name, De.j.deleted, De.j.character, De.j.propertyName, De.j.macroName],
        color: Ee
      }, {
        tag: [De.j.function(De.j.variableName), De.j.labelName],
        color: "#4078f2"
      }, {
        tag: [De.j.color, De.j.constant(De.j.name), De.j.standard(De.j.name)],
        color: te
      }, {
        tag: [De.j.definition(De.j.name), De.j.separator],
        color: se
      }, {
        tag: [De.j.typeName, De.j.className, De.j.number, De.j.changed, De.j.annotation, De.j.modifier, De.j.self, De.j.namespace],
        color: "#c18401"
      }, {
        tag: [De.j.operator, De.j.operatorKeyword, De.j.url, De.j.escape, De.j.regexp, De.j.link, De.j.special(De.j.string)],
        color: "#0184bc"
      }, {
        tag: [De.j.meta, De.j.comment],
        color: Ie
      }, {
        tag: De.j.strong,
        fontWeight: "bold"
      }, {
        tag: De.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: De.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: De.j.link,
        color: Ie,
        textDecoration: "underline"
      }, {
        tag: De.j.heading,
        fontWeight: "bold",
        color: Ee
      }, {
        tag: [De.j.atom, De.j.bool, De.j.special(De.j.variableName)],
        color: te
      }, {
        tag: [De.j.processingInstruction, De.j.string, De.j.inserted],
        color: "#50a14f"
      }, {
        tag: De.j.invalid,
        color: "#000000"
      }]),
      Ne = [Oe, (0, Dk._)(ge)];
    var Be = Ck(43330),
      Fe = Ck(55523);
    const kC = Tk.f.define(),
      eC = Tk.g.define({
        create: () => !1,
        update(kk, ek) {
          for (const Ck of ek.effects) Ck.is(kC) && (kk = Ck.value);
          return kk
        }
      }),
      CC = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function XC(kk, ek) {
      return [eC, Tk.j.fromClass(class {
        constructor(kk) {
          this.view = kk, this.onDown = kk => {
            const ek = kk.target instanceof Element && null !== kk.target.closest(".cm-tooltip");
            0 !== kk.button || ek || this.view.state.field(eC) || this.view.dispatch({
              effects: kC.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(eC) && this.view.dispatch({
              effects: kC.of(!1)
            })
          }, kk.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Tk.r.compute(["selection", eC], (Ck => function(kk, ek, Ck) {
        const Xk = kk.selection.main;
        return Xk.empty || kk.field(eC) || kk.sliceDoc(Xk.from, Xk.to).trim().length < 2 ? null : {
          pos: Xk.from,
          above: !0,
          create: kk => {
            const Xk = document.createElement("div");
            Xk.className = "CodeSelectionActions", Xk.setAttribute("role", "toolbar"), Xk.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Sk,
                label: Tk
              }
              of CC) {
              if (!Ck && "explain" !== Sk) continue;
              const wk = document.createElement("button");
              wk.type = "button", wk.textContent = Tk, "change" !== Sk && (wk.title = Fe.b, wk.dataset.asksAi = "true"), wk.addEventListener("mousedown", (kk => {
                kk.preventDefault()
              })), wk.addEventListener("click", (() => {
                const Ck = kk.state.selection.main;
                if (Ck.empty) return;
                const Xk = {
                  action: Sk,
                  path: ek,
                  fromLine: kk.state.doc.lineAt(Ck.from).number,
                  toLine: kk.state.doc.lineAt(Ck.to > Ck.from && kk.state.doc.lineAt(Ck.to).from === Ck.to ? Ck.to - 1 : Ck.to).number,
                  text: kk.state.sliceDoc(Ck.from, Ck.to)
                };
                rk.k.Xd("WorldCodeAiSelection", Xk), kk.dispatch({
                  selection: {
                    anchor: Ck.to
                  }
                })
              })), Xk.appendChild(wk)
            }
            return {
              dom: Xk
            }
          }
        }
      }(Ck, kk, ek)))]
    }
    var SC = Ck(43291);
    const oC = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      TC = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function wC(kk, ek) {
      const Ck = kk[ek];
      let Xk = "",
        Sk = !1,
        Tk = ek + 1;
      for (; Tk < kk.length && kk[Tk] !== Ck && ("`" === Ck || "\n" !== kk[Tk]);)
        if ("\\" !== kk[Tk]) "`" === Ck && "$" === kk[Tk] && "{" === kk[Tk + 1] && (Sk = !0), Sk || (Xk += kk[Tk]), Tk++;
        else {
          var wk;
          const ek = null !== (wk = kk[Tk + 1]) && void 0 !== wk ? wk : "";
          var ik;
          Sk || (Xk += null !== (ik = TC[ek]) && void 0 !== ik ? ik : ek), Tk += 2
        } return {
        end: Tk + 1,
        text: Xk,
        dynamic: Sk
      }
    }

    function iC(kk) {
      const ek = [],
        Ck = new Map,
        Xk = [];
      let Sk = 1,
        Tk = 0;
      for (; Tk < kk.length;) {
        const ik = kk[Tk];
        if ("\n" === ik) Sk++, Tk++;
        else if ("/" === ik && "/" === kk[Tk + 1]) Tk = kk.indexOf("\n", Tk), Tk = -1 === Tk ? kk.length : Tk;
        else if ("/" === ik && "*" === kk[Tk + 1]) {
          const ek = kk.indexOf("*/", Tk + 2),
            Ck = -1 === ek ? kk.length : ek + 2;
          Sk += kk.slice(Tk, Ck).split("\n").length - 1, Tk = Ck
        } else if ("'" === ik || '"' === ik || "`" === ik) {
          const {
            end: ek
          } = wC(kk, Tk);
          Sk += kk.slice(Tk, ek).split("\n").length - 1, Tk = ek
        } else if ("{" === ik) Xk.push(Tk++);
        else if ("}" === ik) {
          const kk = Xk.pop();
          void 0 !== kk && Ck.set(kk, Tk), Tk++
        } else {
          var wk;
          oC.lastIndex = Tk;
          if (!(/[\w$.]/.test(null !== (wk = kk[Tk - 1]) && void 0 !== wk ? wk : "") ? null : oC.exec(kk))) {
            Tk++;
            continue
          }
          const Ck = oC.lastIndex,
            Xk = kk[Ck],
            ik = "'" === Xk || '"' === Xk || "`" === Xk ? wC(kk, Ck).text : "";
          ek.push({
            pos: Tk,
            line: Sk,
            literal: "" === ik ? null : ik
          }), Tk = Ck
        }
      }
      return {
        code: kk,
        logCalls: ek,
        closingBrace: Ck
      }
    }

    function GC(kk, ek) {
      const Ck = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Xk=ek,Xk.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var Xk;
      const Sk = [...kk.matchAll(Ck)];
      if (1 !== Sk.length) return;
      const {
        index: Tk
      } = Sk[0];
      return {
        line: kk.slice(0, Tk).split("\n").length,
        index: Tk,
        end: Tk + Sk[0][0].length
      }
    }

    function VC(kk, ek) {
      var Ck;
      return null === (Ck = GC(kk, ek)) || void 0 === Ck ? void 0 : Ck.line
    }

    function YC(kk, ek) {
      const Ck = GC(kk.code, ek);
      if (!Ck) return;
      const Xk = kk.code.indexOf("\n", kk.code.indexOf("\n", Ck.end) + 1),
        Sk = -1 === Xk ? kk.code.length : Xk;
      for (const [Tk, wk] of kk.closingBrace)
        if (Tk >= Ck.end && Tk < Sk) return {
          from: Tk,
          to: wk
        }
    }

    function dC(kk, ek, Ck, Xk) {
      const Sk = new Map;
      for (const wk of new Set([...Xk, Ck])) {
        const ek = YC(kk, wk);
        ek && Sk.set(wk, ek)
      }
      if (Ck !== de.g && !Sk.has(Ck)) return;
      const Tk = kk.logCalls.filter((kk => {
        if (null !== kk.literal && !ek.startsWith(`"${kk.literal}`)) return !1;
        for (const [ek, Xk] of Sk)
          if (ek !== Ck && kk.pos > Xk.from && kk.pos < Xk.to) return !1;
        return !0
      }));
      return 1 === Tk.length ? Tk[0].line : void 0
    }

    function uC(kk) {
      var ek;
      const Ck = kk.runs.at(-1);
      return "pending" === (null === Ck || void 0 === Ck ? void 0 : Ck.verdict) ? null : null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : 0
    }

    function KC(kk, ek) {
      return "notStarted" === kk.kind || "notStarted" !== (null === ek || void 0 === ek ? void 0 : ek.verdict) && ("error" === kk.kind || "log" === kk.kind)
    }

    function QC(kk, ek, Ck) {
      const Xk = (0, de.l)(kk.kind);
      return {
        line: ek,
        kind: Xk ? "error" : "log",
        anchor: Ck,
        ...void 0 !== kk.callback ? {
          callback: kk.callback
        } : {},
        text: Xk ? (0, SC.e)(kk.text).text : kk.text,
        raw: kk.text,
        count: kk.count,
        lastAt: kk.lastAt,
        emptyValue: Xk && /\b(?:undefined|null)\b/.test(kk.text),
        entryIds: [kk.id]
      }
    }

    function JC(kk) {
      return ("error" === kk.kind ? 2 : 0) + ("line" === kk.anchor ? 1 : 0)
    }

    function PC(kk, ek, Ck, Xk) {
      var Sk;
      const Tk = kk.runs.at(-1),
        wk = null !== (Sk = null === Tk || void 0 === Tk ? void 0 : Tk.callbacks) && void 0 !== Sk ? Sk : [],
        ik = new Map,
        Gk = kk => {
          const ek = ik.get(kk.line);
          ik.set(kk.line, ek ? function(kk, ek) {
            const [Ck, Xk] = JC(ek) > JC(kk) || JC(ek) === JC(kk) && ek.lastAt >= kk.lastAt ? [ek, kk] : [kk, ek];
            return {
              ...Ck,
              count: Ck.kind === Xk.kind ? Ck.count + Xk.count : Ck.count,
              lastAt: Math.max(Ck.lastAt, Xk.lastAt),
              entryIds: [...Ck.entryIds, ...Xk.entryIds]
            }
          }(ek, kk) : kk)
        };
      let Vk;
      for (const Yk of function(kk) {
          const ek = uC(kk);
          return kk.entries.filter((kk => kk.runId === ek))
        }(kk)) {
        if (!KC(Yk, Tk) || !((0, de.l)(Yk.kind) ? Xk.errors : Xk.logs)) continue;
        if (Yk.location) {
          Yk.location.path === ek && Gk(QC(Yk, Yk.location.line, "line"));
          continue
        }
        const kk = Yk.codeBlock && ek === Be.d ? de.g : Yk.callback;
        if (void 0 === kk) continue;
        if ("log" === Yk.kind) {
          Vk ??= iC(Ck);
          const ek = dC(Vk, Yk.text, kk, wk);
          void 0 !== ek && Gk(QC(Yk, ek, "line"));
          continue
        }
        const Sk = kk === de.g ? void 0 : VC(Ck, kk);
        void 0 !== Sk && Gk(QC(Yk, Sk, "callback"))
      }
      return [...ik.values()].sort(((kk, ek) => kk.line - ek.line))
    }

    function xC(kk, ek) {
      return (0, ie.x)(xe.e.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${kk}`, ek)
    }

    function cC(kk, ek, Ck) {
      const Xk = document.createElement(kk);
      return Xk.className = ek, Ck.appendChild(Xk), Xk
    }
    class AC {
      constructor(kk) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const ek = cC("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = cC("strong", "cm-codeNotePopoverTitle", ek);
        const Ck = cC("button", "cm-codeNotePopoverClose", ek);
        Ck.type = "button", Ck.textContent = "\xd7", Ck.setAttribute("aria-label", xC("close")), Ck.addEventListener("mousedown", (kk => {
          kk.preventDefault()
        })), Ck.addEventListener("click", kk), this.value = cC("pre", "cm-codeNotePopoverValue", this.dom), this.count = cC("div", "cm-codeNotePopoverCount", this.dom), this.where = cC("div", "cm-codeNotePopoverWhere", this.dom), this.stale = cC("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = xC("stale"), this.raw = cC("details", "cm-codeNotePopoverRaw", this.dom), cC("summary", "", this.raw).textContent = xC("raw"), this.rawText = cC("pre", "", this.raw)
      }
      show(kk) {
        var ek;
        const Ck = "error" === kk.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Ck), this.title.textContent = Ck ? kk.text : xC("logTitle"), this.value.hidden = Ck, this.value.textContent = Ck ? "" : kk.text, this.count.hidden = kk.count < 2, this.count.textContent = xC(Ck ? "happened" : "printed", {
          count: String(kk.count)
        }), this.where.textContent = xC(function(kk) {
          return "log" === kk.kind ? "whereLog" : "callback" === kk.anchor ? "whereCallback" : kk.emptyValue ? "whereEmpty" : "whereLine"
        }(kk), {
          callback: null !== (ek = kk.callback) && void 0 !== ek ? ek : ""
        }), this.stale.hidden = !kk.stale, this.raw.hidden = !Ck || kk.raw === kk.text, this.rawText.textContent = kk.raw
      }
    }
    const yC = 3,
      UC = 250,
      RC = new WeakMap,
      lC = Zk.C.define(),
      pC = Zk.C.define();

    function nC(kk, ek, Ck) {
      return ek.notes.flatMap((Xk => {
        const Sk = function(kk, ek, Ck) {
          if (Ck < 1 || Ck > kk.lines) return null;
          const {
            from: Xk,
            to: Sk
          } = kk.line(Ck);
          return {
            pos: ek.mapPos(Xk, 1),
            stale: !1 !== ek.touchesRange(Xk, Sk)
          }
        }(ek.ran, ek.changes, Xk.line);
        return Sk ? [{
          ...Xk,
          path: kk,
          lineNow: Ck.lineAt(Sk.pos).number,
          stale: Sk.stale || ek.lostEdits
        }] : []
      }))
    }

    function fC(kk) {
      return JSON.stringify(kk.map((kk => {
        let {
          line: ek,
          kind: Ck,
          anchor: Xk,
          count: Sk,
          text: Tk
        } = kk;
        return [ek, Ck, Xk, Sk, Tk]
      })))
    }
    class ZC extends ak.p {
      constructor(kk, ek) {
        super(), this.note = kk, this.toggle = ek
      }
      eq(kk) {
        const [ek, Ck] = [this.note, kk.note];
        return ek.line === Ck.line && ek.kind === Ck.kind && ek.anchor === Ck.anchor && ek.text === Ck.text && ek.count === Ck.count && ek.stale === Ck.stale
      }
      toDOM() {
        const {
          note: kk
        } = this, ek = document.createElement("span");
        ek.className = `cm-codeNoteChip cm-codeNote-${kk.kind}`, ek.classList.toggle("cm-codeNoteSomewhere", "callback" === kk.anchor), ek.classList.toggle("cm-codeNoteStale", kk.stale), ek.setAttribute("role", "button"), ek.title = kk.text;
        const Ck = document.createElement("span");
        if (Ck.className = "cm-codeNoteChipText", Ck.textContent = function(kk) {
            return "log" === kk.kind ? kk.text : (0, SC.e)(kk.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(kk), ek.appendChild(Ck), kk.count > 1) {
          const Ck = document.createElement("span");
          Ck.className = "cm-codeNoteChipCount", Ck.textContent = `\xd7${kk.count}`, ek.appendChild(Ck)
        }
        return ek.addEventListener("mousedown", (kk => {
          kk.preventDefault()
        })), ek.addEventListener("click", (() => {
          this.toggle(kk.line)
        })), ek
      }
    }
    class aC extends ak.k {
      constructor(kk) {
        super(), this.note = kk
      }
      eq(kk) {
        var ek, Ck, Xk, Sk, Tk, wk;
        return (null === (ek = this.note) || void 0 === ek ? void 0 : ek.kind) === (null === (Ck = kk.note) || void 0 === Ck ? void 0 : Ck.kind) && (null === (Xk = this.note) || void 0 === Xk ? void 0 : Xk.anchor) === (null === (Sk = kk.note) || void 0 === Sk ? void 0 : Sk.anchor) && (null === (Tk = this.note) || void 0 === Tk ? void 0 : Tk.stale) === (null === (wk = kk.note) || void 0 === wk ? void 0 : wk.stale)
      }
      toDOM() {
        const kk = document.createElement("span"),
          {
            note: ek
          } = this;
        return kk.className = ek ? `cm-codeNoteDot cm-codeNote-${ek.kind}` : "cm-codeNoteDot", kk.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === ek || void 0 === ek ? void 0 : ek.anchor)), kk.classList.toggle("cm-codeNoteStale", !0 === (null === ek || void 0 === ek ? void 0 : ek.stale)), kk
      }
    }

    function qC(kk, ek, Ck) {
      var Xk;
      if (!ek.errors && !ek.logs) return [];
      const Sk = null !== (Xk = RC.get(Ck)) && void 0 !== Xk ? Xk : new Map;
      RC.set(Ck, Sk);
      const Tk = Zk.D.define({
          create(Xk) {
            const Tk = Ck.getState(),
              wk = uC(Tk),
              ik = Sk.get(kk),
              Gk = {
                ran: Xk.doc,
                changes: Zk.ChangeSet.empty(Xk.doc.length),
                lostEdits: !1
              };
            let Vk = Gk;
            ik && ik.runKey === wk && (Vk = ik.changes.apply(ik.ran).eq(Xk.doc) ? ik : {
              ...Gk,
              lostEdits: !0
            });
            const Yk = null === wk ? [] : PC(Tk, kk, Vk.ran.toString(), ek),
              dk = {
                runKey: wk,
                ran: Vk.ran,
                changes: Vk.changes,
                lostEdits: Vk.lostEdits,
                notes: Yk,
                openLine: null
              };
            return {
              ...dk,
              placed: nC(kk, dk, Xk.doc)
            }
          },
          update(ek, Ck) {
            let Xk = ek;
            Ck.docChanged && (Xk = {
              ...Xk,
              changes: Xk.changes.compose(Ck.changes)
            });
            for (const kk of Ck.effects)
              if (kk.is(lC)) {
                const {
                  runKey: ek,
                  notes: Sk
                } = kk.value, Tk = ek !== Xk.runKey;
                Tk && null !== Xk.runKey && (Xk = {
                  ...Xk,
                  ran: Ck.state.doc,
                  changes: Zk.ChangeSet.empty(Ck.state.doc.length),
                  lostEdits: !1
                }), Xk = {
                  ...Xk,
                  runKey: ek,
                  notes: Sk,
                  openLine: Tk ? null : Xk.openLine
                }
              } else kk.is(pC) && (Xk = {
                ...Xk,
                openLine: kk.value
              });
            return Xk === ek ? ek : {
              ...Xk,
              placed: nC(kk, Xk, Ck.state.doc)
            }
          },
          provide: kk => ak.jb.compute([kk], (ek => {
            const {
              openLine: Ck,
              placed: Xk
            } = ek.field(kk), Sk = Xk.find((kk => kk.line === Ck));
            return Sk ? {
              pos: ek.doc.line(Sk.lineNow).to,
              above: !1,
              create: ik(Sk.line)
            } : null
          }))
        }),
        wk = new Map;

      function ik(kk) {
        let ek = wk.get(kk);
        return ek || (ek = ek => {
          const Ck = new AC((() => {
              ek.dispatch({
                effects: pC.of(null)
              })
            })),
            Xk = ek => {
              const Xk = ek.field(Tk).placed.find((ek => ek.line === kk));
              Xk && Ck.show(Xk)
            };
          return Xk(ek.state), {
            dom: Ck.dom,
            update: kk => {
              Xk(kk.state)
            }
          }
        }, wk.set(kk, ek)), ek
      }
      const Gk = ak.m.fromClass(class {
        constructor(kk) {
          this.view = kk, this.xe = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = kk => {
            const ek = this.view.state.field(Tk).openLine;
            this.view.dispatch({
              effects: pC.of(ek === kk ? null : kk)
            })
          }, this.xe = this.chips(), this.unsubscribe = Ck.subscribe((() => {
            this.schedule()
          }))
        }
        update(ek) {
          const Ck = ek.state.field(Tk);
          (ek.docChanged || ek.viewportChanged || ek.startState.field(Tk) !== Ck) && (this.xe = this.chips()), ek.docChanged && this.schedule(), Sk.set(kk, Ck)
        }
        destroy() {
          var kk;
          window.clearTimeout(null !== (kk = this.timer) && void 0 !== kk ? kk : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: kk
          } = this.view, ek = [... function(kk, ek, Ck) {
            const Xk = kk.filter(ek).sort(((kk, ek) => JC(ek) - JC(kk) || kk.line - ek.line));
            return new Set(Xk.slice(0, Ck))
          }(kk.field(Tk).placed, (ek => {
            const {
              from: Ck,
              to: Xk
            } = kk.doc.line(ek.lineNow);
            return this.view.pCk.some((kk => kk.from <= Xk && kk.to >= Ck))
          }), yC)].map((ek => ak.c.widget({
            widget: new ZC(ek, this.toggle),
            side: 1
          }).range(kk.doc.line(ek.lineNow).to)));
          return ak.c.set(ek, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), UC))
        }
        refresh() {
          const Xk = Ck.getState(),
            Sk = uC(Xk),
            wk = this.view.state.field(Tk),
            ik = Sk !== wk.runKey && null !== wk.runKey ? this.view.state.doc : wk.ran,
            Gk = null === Sk ? [] : PC(Xk, kk, ik.toString(), ek);
          Sk === wk.runKey && fC(Gk) === fC(wk.notes) || this.view.dispatch({
            effects: lC.of({
              runKey: Sk,
              notes: Gk
            })
          })
        }
      }, {
        provide: kk => ak.j.xe.of((ek => {
          var Ck, Xk;
          return null !== (Ck = null === (Xk = ek.plugin(kk)) || void 0 === Xk ? void 0 : Xk.xe) && void 0 !== Ck ? Ck : ak.c.none
        }))
      });
      return [Tk, Gk, (0, ak.E)({
        class: "cm-codeNotesGutter",
        markers: kk => {
          const {
            doc: ek
          } = kk.state, Ck = kk.state.field(Tk).placed.map((kk => new aC(kk).range(ek.line(kk.lineNow).from)));
          return Zk.z.of(Ck, !0)
        },
        initialSpacer: () => new aC(null),
        domEventHandlers: {
          mousedown: (kk, ek, Ck) => {
            const Xk = ((kk, ek) => {
              const {
                placed: Ck,
                openLine: Xk
              } = kk.state.field(Tk), Sk = Ck.find((kk => kk.lineNow === ek));
              return !!Sk && (kk.dispatch({
                effects: pC.of(Xk === Sk.line ? null : Sk.line)
              }), !0)
            })(kk, kk.state.doc.lineAt(ek.from).number);
            return Xk && Ck.preventDefault(), Xk
          }
        }
      })]
    }
    var bC = Ck(43265);

    function rC(kk, ek, Ck) {
      const Xk = Ck || "\n",
        Sk = kk.getSourceFile(ek);
      (null === Sk || void 0 === Sk ? void 0 : Sk.text) !== Xk && (Sk && kk.deleteFile(ek), kk.createFile(ek, Xk))
    }
    const MC = new WeakMap;

    function jC(kk, ek) {
      let Ck;
      const Xk = new Map;
      return Sk => {
        var Tk, wk, ik;
        null === (Tk = Ck) || void 0 === Tk || Tk.disconnect(), Ck = new zC;
        const Gk = Ck.whenVisible,
          Vk = kk.languageService.getCompletionsAtPosition(ek, Sk.pos, {}),
          Yk = kk.getSourceFile(ek);
        if (!Vk) return {
          from: Sk.pos,
          options: []
        };
        let dk = null !== (wk = null === (ik = Vk.optionalReplacementSpan) || void 0 === ik ? void 0 : ik.start) && void 0 !== wk ? wk : Sk.pos;
        if (!Vk.optionalReplacementSpan) {
          const kk = Sk.state.doc.sliceString(0, Sk.pos);
          for (; dk > 0 && /[\w$]/.test(kk[dk - 1]);) dk--
        }
        const uk = Vk.entries.filter((kk => kk.kind !== Jk().ScriptElementKind.warning));
        return {
          from: dk,
          options: uk.map((Ck => {
            var Tk, wk, ik, Vk;
            const uk = null !== (Tk = null === (wk = Ck.replacementSpan) || void 0 === wk ? void 0 : wk.start) && void 0 !== Tk ? Tk : dk,
              Kk = Ck.replacementSpan ? Ck.replacementSpan.start + Ck.replacementSpan.length : Sk.pos,
              Qk = null !== (ik = Ck.insertText) && void 0 !== ik ? ik : Ck.name;
            let Pk;
            const xk = () => (Pk || kk.getSourceFile(ek) !== Yk || (Pk = kk.languageService.getCompletionEntryDetails(ek, Sk.pos, Ck.name, {}, Ck.source, {}, Ck.data)), Pk),
              ck = {
                label: Ck.name,
                info: () => {
                  var kk;
                  const ek = Jk().displayPartsToString(null === (kk = xk()) || void 0 === kk ? void 0 : kk.documentation);
                  return ek ? document.createTextNode(ek) : null
                },
                apply: kk => {
                  kk.dispatch({
                    changes: {
                      from: uk,
                      to: Kk,
                      insert: Qk
                    },
                    selection: {
                      anchor: uk + Qk.length
                    }
                  })
                }
              };
            return MC.set(ck, {
              details: xk,
              whenVisible: Gk,
              knownType: Xk,
              typeKey: `${Ck.name}\0${null!==(Vk=Ck.source)&&void 0!==Vk?Vk:""}`
            }), ck
          }))
        }
      }
    }
    const LC = {
      position: 80,
      render(kk) {
        const ek = MC.get(kk);
        if (!ek) return null;
        const Ck = document.createElement("span");
        return Ck.className = "cm-completionDetail", Ck.textContent = ek.knownType.get(ek.typeKey) || "\xa0", ek.whenVisible(Ck, (() => {
          const kk = ek.details();
          if (kk) {
            const Xk = Jk().displayPartsToString(kk.displayParts);
            ek.knownType.set(ek.typeKey, Xk), Ck.textContent = Xk || "\xa0"
          }
        })), Ck
      }
    };
    class zC {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((kk => {
          for (const Xk of kk) {
            var ek, Ck;
            if (Xk.isIntersecting) null === (ek = this.observer) || void 0 === ek || ek.unobserve(Xk.target), null === (Ck = this.callbacks.get(Xk.target)) || void 0 === Ck || Ck()
          }
        })), this.whenVisible = (kk, ek) => {
          this.observer ? (this.callbacks.set(kk, ek), this.observer.observe(kk)) : ek()
        }
      }
      disconnect() {
        var kk;
        null === (kk = this.observer) || void 0 === kk || kk.disconnect()
      }
    }
    var hC = Ck(1402);
    const DC = new Set(["(", "{", "[", "<"]),
      EC = new Set([")", "}", "]", ">"]),
      sC = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function IC(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Ck(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = [];
        for (const Sk of kk) {
          let kk;
          kk = "punctuation" === Sk.kind ? sC.text : "parameterName" === Sk.kind ? sC.parameterName : ek, Xk.push({
            str: Sk.text,
            style: {
              color: kk,
              opacity: Ck ? .5 : void 0
            }
          })
        }
        return Xk
      }
      const Xk = [];
      if (Xk.push(...Ck(kk.prefixDisplayParts, sC.text)), kk.parameters.length > 0) {
        Xk.push("\n");
        for (let Sk = 0; Sk < kk.parameters.length; Sk++) {
          const Tk = kk.parameters[Sk];
          Xk.push("\t"), Xk.push(...Ck(Tk.displayParts, sC.parameter, null !== ek && Sk !== ek)), Xk.push("\n")
        }
      }
      return Xk.push(...Ck(kk.suffixDisplayParts, sC.suffix)), kk.documentation && (Xk.push("\n\n"), Xk.push(...Ck(kk.documentation, sC.docs))), Xk
    }
    var tC = function(kk) {
      return kk[kk.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", kk[kk.DuplicateIdentifier = 2300] = "DuplicateIdentifier", kk
    }(tC || {});
    const WC = new Set([tC.DuplicateIdentifier]),
      HC = new Set([tC.VariableDefinedElsewhere]),
      vC = new Set([]),
      mC = "/index.js";

    function OC(kk) {
      return "/" + kk
    }

    function gC(kk) {
      return !!kk && ((0, Uk.p)(kk) || (0, Uk.o)(kk))
    }

    function NC(kk, ek, Ck) {
      return () => {
        let Xk = [...ek.languageService.getSemanticDiagnostics(Ck), ...ek.languageService.getSyntacticDiagnostics(Ck)];
        return Xk = Xk.filter((kk => !(0, pk.L)(kk.start) && !(0, pk.L)(kk.length) && !WC.has(kk.code))), kk || (Xk = Xk.filter((kk => !HC.has(kk.code)))), Xk.map((kk => ({
          from: kk.start,
          to: kk.start + kk.length,
          message: "string" === typeof kk.messageText ? kk.messageText : kk.messageText.messageText,
          severity: vC.has(kk.code) ? "warning" : "error"
        })))
      }
    }

    function BC(kk) {
      return ek => {
        const Ck = document.createElement("div");
        Ck.className = "CodeEditorTooltip";
        let Xk = !1;
        return queueMicrotask((() => {
          Xk || (ik.render((0, hC.jsx)(uk.c, {
            text: kk
          }), Ck), ek.requestMeasure())
        })), {
          dom: Ck,
          destroy() {
            Xk = !0, queueMicrotask((() => {
              ik.unmountComponentAtNode(Ck)
            }))
          }
        }
      }
    }

    function FC(kk, ek, Ck) {
      return Xk => {
        var Sk;
        if (!ek) return [];
        const Tk = null === (Sk = Xk.selection.Ld[0]) || void 0 === Sk ? void 0 : Sk.head;
        if (void 0 === Tk) return [];
        const wk = kk.languageService.getSignatureHelpItems(Ck, Tk, {});
        if (!wk || !wk.items.length) return [];
        const ik = wk.applicableSpan.start - wk.items[0].prefixDisplayParts.map((kk => kk.text)).join("").length,
          Gk = wk.applicableSpan.start,
          Vk = Xk.doc.lineAt(Tk),
          Yk = Vk.from,
          dk = Math.min(Vk.to, Tk);
        let uk, Kk;
        return ik < Yk ? (uk = Yk, Kk = dk) : (uk = ik, Kk = Gk), [{
          pos: uk,
          end: Kk,
          above: !1,
          create: BC(IC(wk.items[0], wk.argumentIndex))
        }]
      }
    }

    function kX(kk, ek) {
      return (Ck, Xk, Sk) => {
        const Tk = kk.languageService.getQuickInfoAtPosition(ek, Xk);
        if (!Tk) return [];
        const wk = Tk.textSpan.start,
          ik = Tk.textSpan.start + Tk.textSpan.length;
        if (Xk < wk || Xk >= ik) return [];
        if (Tk.kind === Jk().ScriptElementKind.memberFunctionElement || Tk.kind === Jk().ScriptElementKind.variableElement && "declare" === Tk.kindModifiers) {
          const kk = Tk.displayParts.findIndex((kk => "space" === kk.kind)); - 1 !== kk && (Tk.displayParts = Tk.displayParts.slice(kk));
          const ek = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Ck = Tk.displayParts.findIndex((kk => "punctuation" === kk.kind && "(" === kk.text)); - 1 !== Ck && (ek.prefixDisplayParts = Tk.displayParts.slice(0, Ck + 1), Tk.displayParts = Tk.displayParts.slice(Ck + 1));
          const Xk = Tk.displayParts.findLastIndex((kk => "punctuation" === kk.kind && ")" === kk.text)); - 1 !== Xk && (ek.suffixDisplayParts = Tk.displayParts.slice(Xk), Tk.displayParts = Tk.displayParts.slice(0, Xk));
          let Sk = 0,
            Gk = [];
          for (const wk of Tk.displayParts)
            if (DC.has(wk.text) ? Sk++ : EC.has(wk.text) && Sk--, "lineBreak" !== wk.kind) {
              if ("space" === wk.kind) {
                if (0 === Gk.length) continue;
                Gk.push({
                  kind: "space",
                  text: " "
                })
              } else Gk.push(wk);
              0 === Sk && "," === wk.text && (ek.parameters.push({
                displayParts: Gk
              }), Gk = [])
            } return Gk.length > 0 && ek.parameters.push({
            displayParts: Gk
          }), ek.documentation = Tk.documentation, [{
            pos: wk,
            end: ik,
            above: !0,
            create: BC(IC(ek))
          }]
        }
        const Gk = [];
        for (const kk of Tk.displayParts) Gk.push({
          str: kk.text,
          style: {
            color: sC.text
          }
        });
        if (Tk.documentation) {
          Gk.push("\n\n");
          for (const kk of Tk.documentation) Gk.push({
            str: kk.text,
            style: {
              color: sC.docs
            }
          })
        }
        return [{
          pos: wk,
          end: ik,
          above: !0,
          create: BC(Gk)
        }]
      }
    }
    const eX = {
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
      semicolons: Jk().SemicolonPreference.Insert
    };
    const CX = Tk.f.define(),
      XX = {
        lineNumbers: !0,
        tabSize: 4
      };

    function SX(kk) {
      let {
        isLobbyCode: ek,
        code: Ck,
        onChange: ik,
        canEditCode: uk,
        setTemporaryMessage: Qk,
        onEscape: pk,
        showTooltips: vk,
        lightMode: mk,
        collabState: gk,
        onRemoteDocChange: Nk,
        files: Bk,
        activePath: Fk,
        pluginName: ee,
        pluginFile: Ce,
        pluginSource: Xe,
        setActiveDocReplacer: oe,
        showAiHints: we,
        canAiChangeCode: ie = uk,
        consoleStore: Ve
      } = kk;
      const [Ye, de] = (0, wk.useState)(null), ue = null === gk || void 0 === gk ? void 0 : gk.version, Ke = null === gk || void 0 === gk ? void 0 : gk.clientID, Qe = (0, wk.useRef)({
        isLobbyCode: ek,
        files: Bk,
        code: Ck,
        activePath: Fk
      }), Je = (0, wk.useRef)(Nk);
      Je.current = Nk;
      const Pe = (0, wk.useRef)(null),
        xe = (0, wk.useRef)(gk);
      xe.current = gk;
      const ye = (0, wk.useRef)(null),
        Ue = (0, wk.useRef)(null),
        Re = (0, wk.useRef)(null),
        le = (0, wk.useRef)(pk);
      le.current = pk;
      const pe = (0, wk.useRef)(Ck);
      pe.current = Ck;
      const ne = (0, wk.useRef)(Xe);
      ne.current = Xe;
      const [fe] = (0, bC.v)(bC.n), [Ze] = (0, bC.v)(bC.s), [qe] = (0, bC.v)(bC.t), Me = function(kk, ek, Ck, Xk) {
        return Ck ? `/plugin-preview/${Ck}/${null!==Xk&&void 0!==Xk?Xk:"index.ts"}` : kk ? OC(null !== ek && void 0 !== ek ? ek : yk.e) : mC
      }(ek, Fk, ee, Ce);
      (0, wk.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: kk,
            files: ek,
            code: Ck,
            activePath: Xk
          } = Qe.current, Sk = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Jk().ModuleKind.ESNext,
            moduleResolution: Jk().ModuleResolutionKind.Bundler,
            target: Jk().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Ak.f).map((kk => [kk.specifier, [kk.typesVfsPath]])))
            }
          }, Tk = new Map, wk = [];
          if (kk) {
            const kk = null !== ek && void 0 !== ek ? ek : {
              [yk.e]: Ck || "\n"
            };
            for (const [ek, Ck] of Object.entries(kk)) {
              const kk = OC(ek);
              Tk.set(kk, Ck || "\n"), wk.push(kk)
            }
            const Sk = OC(null !== Xk && void 0 !== Xk ? Xk : yk.e);
            Tk.has(Sk) ? Tk.set(Sk, Ck || "\n") : (Tk.set(Sk, Ck || "\n"), wk.push(Sk)), Tk.set("/node_modules/@bloxd/index.d.ts", Yk.default), wk.push("/node_modules/@bloxd/index.d.ts");
            for (const ek of Object.values(Ak.f)) {
              Tk.set(ek.typesVfsPath, ek.types), wk.push(ek.typesVfsPath);
              for (const [kk, Ck] of Object.entries(ek.files)) {
                const Xk = `/plugin-preview/${ek.name}/${kk}`;
                Tk.set(Xk, Ck || "\n"), wk.push(Xk)
              }
            }
          } else Tk.set(mC, Ck || "\n"), wk.push(mC);
          Tk.set("/globals.d.ts", kk ? Vk.b : Gk.c), Tk.set("/lib.d.ts", dk.b), wk.push("/globals.d.ts", "/lib.d.ts");
          const ik = Kk.d(Tk),
            uk = Kk.g(ik, wk, Jk(), Sk);
          de({
            Ad: uk,
            fsMap: Tk
          })
        }()
      }), []), (0, wk.useEffect)((() => {
        var kk, Xk;
        if (!Ye || !ek) return;
        const {
          Ad: Sk,
          fsMap: Tk
        } = Ye;
        if (function(kk, ek, Ck) {
            const Xk = new Set;
            for (const [Sk, Tk] of Object.entries(Ck)) {
              const Ck = OC(Sk);
              Xk.add(Ck);
              const wk = Tk || "\n";
              ek.get(Ck) !== wk && (ek.set(Ck, wk), rC(kk, Ck, wk))
            }
            for (const Sk of [...ek.keys()]) "/globals.d.ts" === Sk || "/lib.d.ts" === Sk || Sk.startsWith("/node_modules/") || Sk.startsWith("/plugin-preview/") || Xk.has(Sk) || (ek.delete(Sk), kk.getSourceFile(Sk) && kk.deleteFile(Sk))
          }(Sk, Tk, null !== Bk && void 0 !== Bk ? Bk : {
            [yk.e]: Ck || "\n"
          }), ee) return void rC(Sk, Me, Xe || "\n");
        const wk = null !== (kk = null === (Xk = Pe.current) || void 0 === Xk ? void 0 : Xk.state.doc.toString()) && void 0 !== kk ? kk : Ck;
        rC(Sk, Me, wk || "\n")
      }), [Bk, Fk, Ye, ee, Xe, Me, Ck, ek]), (0, wk.useEffect)((() => {
        if (!Ye) return;
        const {
          Ad: kk
        } = Ye;
        rC(kk, Me, (ee ? Xe : Ck) || "\n")
      }), [Ck, ee, Xe, Me, Ye]), (0, wk.useEffect)((() => () => {
        Ue.current && (Ue.current(), Ue.current = null)
      }), []), (0, wk.useEffect)((() => (oe(((kk, ek) => {
        if (ee) return !1;
        const Ck = Pe.current,
          Xk = xe.current,
          Sk = Xk ? (0, Uk.t)(Xk.docKey) : null;
        if (!Ck || !Xk || ye.current !== Xk.clientID || kk !== Sk) return !1;
        const Tk = Ck.state.doc.toString();
        return Tk !== ek && Ck.dispatch({
          changes: {
            from: 0,
            to: Tk.length,
            insert: ek
          }
        }), !0
      })), () => {
        Pe.current = null, ye.current = null, oe(null)
      })), [oe, ee]);
      const je = ek ? ee ? null : null !== Fk && void 0 !== Fk ? Fk : yk.e : Be.d,
        Le = Te(Pe, je);
      Ge(Pe, Qk), (0, lk.h)("FormatCode", (() => {
        if (!Ye || !Pe.current || ee) return;
        const {
          Ad: kk,
          fsMap: Ck
        } = Ye, Xk = kk.getSourceFile(Me).getFullText();
        let Sk = 0;
        if (ek && Bk)
          for (const [ek, ik] of Object.entries(Bk)) ek !== (null !== Fk && void 0 !== Fk ? Fk : yk.e) && (Sk += ik.length);
        const Tk = function(kk, ek, Ck, Xk, Sk) {
          const Tk = kk.languageService.getFormattingEditsForDocument(Xk, eX);
          if (!Tk.length) return nk.d.error("Code is already formatted.");
          Tk.sort(((kk, ek) => ek.span.start - kk.span.start));
          let wk = kk.getSourceFile(Xk).getFullText();
          for (const ik of Tk) wk = wk.slice(0, ik.span.start) + ik.wG + wk.slice(ik.span.start + ik.span.length);
          return wk !== (Ck ? (0, Rk.n)(wk, Sk) : (0, Rk.j)(wk)) ? nk.d.error("Formatting the code will go beyond the character limit.") : nk.d.value(wk)
        }(kk, 0, ek, Me, Sk);
        if (Tk.isError()) return void Qk({
          message: Tk.asError().message,
          type: "warning"
        });
        const wk = Tk.getValue();
        wk && (Pe.current.dispatch({
          changes: {
            from: 0,
            to: Xk.length,
            insert: wk
          },
          selection: {
            anchor: wk.length
          }
        }), rC(kk, Me, wk), ik(wk))
      }));
      const ze = (0, wk.useMemo)((() => {
        if (!Ye) return [];
        const {
          Ad: kk,
          fsMap: Ck
        } = Ye;
        ! function(kk, ek, Ck, Xk) {
          if (kk.getSourceFile(Ck)) return;
          const Sk = Xk || "\n";
          ek.set(Ck, Sk), kk.createFile(Ck, Sk)
        }(kk, Ck, Me, (ee ? ne.current : pe.current) || "\n");
        const wk = ek && gC(ee ? null !== Ce && void 0 !== Ce ? Ce : "index.ts" : Fk),
          ik = [(0, Sk.b)({
            jsx: !1,
            typescript: wk
          }), Tk.e.highest(Tk.b.domEventHandlers({
            keydown: kk => (kk.stopPropagation(), !1)
          })), Tk.e.lowest(Tk.b.domEventHandlers({
            keydown: kk => "Escape" === kk.key && (le.current(), !0)
          })), (0, Xk.e)({
            override: [jC(kk, Me)],
            addToOptions: [LC]
          }), ak.m.fromClass(class {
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
                (0, Dk.$)(this.view.state, kk) || (0, Dk.G)(this.view, kk, Ek) || this.scheduleParse()
              }), sk))
            }
          }), ...ke, ...Se, Tk.b.lineWrapping, Tk.g.define({
            create: FC(kk, vk, Me),
            update(ek, Ck) {
              const Xk = Ck.effects.some((kk => kk.is(CX)));
              return Ck.docChanged || Ck.selection || Xk ? (rC(kk, Me, Ck.state.doc.toString()), FC(kk, vk, Me)(Ck.state)) : ek
            },
            provide: kk => Tk.r.computeN([kk], (ek => ek.field(kk)))
          }), (0, Tk.o)(kX(kk, Me)), (0, xk.g)(NC(ek, kk, Me)), Tk.j.fromClass(class {
            constructor(kk) {
              this.view = kk, this.searchPanel = null
            }
            update(kk) {
              const ek = kk.view.dom.querySelector(".cm-search");
              if (ek !== this.searchPanel) {
                if (this.searchPanel = ek, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (kk => {
                  "Escape" === kk.key && (0, Pk.d)(this.view), kk.stopPropagation()
                }))
              }
            }
          })];
        var Gk;
        ek && !ee && qe && ik.push((Gk = {
          source: jk.g,
          now: Date.now,
          translate: ce,
          plainWords: Ae
        }, [ae.init((() => be(Gk))), re(Gk), he(Gk)])), we && !ee && ik.push(XC(ek ? null !== Fk && void 0 !== Fk ? Fk : yk.e : Be.d, ie)), Ve && !ee && ik.push(qC(ek ? null !== Fk && void 0 !== Fk ? Fk : yk.e : Be.d, {
          errors: fe,
          logs: Ze
        }, Ve));
        const Vk = xe.current;
        if (Vk && !ee) {
          ik.push(... function(kk, ek, Ck, Xk, Sk) {
            let Tk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const wk = (0, Uk.t)(Ck),
              ik = ak.m.fromClass(class {
                constructor(kk) {
                  this.view = kk, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = rk.k.subscribe("codeCollab", (kk => {
                    kk.docKey === wk && kk.type === Uk.f.Updates && (kk.updates ? this.applyUpdates(kk.updates) : this.pull())
                  })), this.runToken = rk.k.subscribe("codeCollabRun", (kk => {
                    kk.docKey === wk && (this.queuedRuns.push({
                      runId: kk.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, fk.j)(this.view.state).length > 0) return;
                  const kk = Date.now() - jk.d / 2;
                  for (const {
                      runId: ek,
                      queuedAt: Ck
                    }
                    of this.queuedRuns) Ck >= kk && qk.gameBridge.send("sendCodeCollab", {
                    VX: Uk.b.Run,
                    YX: wk,
                    dX: ek
                  });
                  this.queuedRuns = []
                }
                applyUpdates(kk) {
                  const ek = JSON.parse(kk).map((kk => ({
                    clientID: kk.clientID,
                    changes: Zk.ChangeSet.fromJSON(kk.changes)
                  })));
                  ek.length > 0 && (this.view.dispatch((0, fk.h)(this.view.state, ek)), Sk && Sk(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(kk) {
                  Tk && (kk.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const kk = (0, fk.j)(this.view.state);
                  if (this.pushing || !kk.length) return;
                  const ek = Date.now() - this.lastPushTime;
                  if (ek < hk) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), hk - ek)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Lk);
                  const Ck = (0, fk.d)(this.view.state),
                    Sk = kk.map((kk => ({
                      clientID: kk.clientID,
                      changes: kk.changes.toJSON()
                    }))),
                    Tk = JSON.stringify(Sk);
                  Tk.length <= Uk.i ? qk.gameBridge.send("sendCodeCollab", {
                    VX: Uk.b.Push,
                    YX: wk,
                    dX: Ck,
                    QX: Tk
                  }) : (0, Mk.postJsonWithMetricsCookiesAndJsonResponse)(`${Xk.gsUrl}/code/collab-push`, bk.k["collab-push"].toBuffer({
                    gameNameWithVariation: Xk.gameNameWithVariation,
                    lobbyName: Xk.lobbyName,
                    docKey: wk,
                    version: Ck,
                    updates: Tk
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
                  const kk = (0, fk.d)(this.view.state);
                  (0, Mk.postJsonWithMetricsCookiesAndJsonResponse)(`${Xk.gsUrl}/code/collab-pull`, bk.k["collab-pull"].toBuffer({
                    gameNameWithVariation: Xk.gameNameWithVariation,
                    lobbyName: Xk.lobbyName,
                    docKey: wk,
                    fromVersion: kk
                  }), {
                    retries: 1
                  }).then((kk => {
                    this.destroyed || (kk.fullDoc ? rk.k.Xd("codeCollabRejoin", {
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
                  if (kk - this.lastCursorSent < zk) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), zk)));
                  this.lastCursorSent = kk;
                  const ek = this.view.state.selection.main;
                  qk.gameBridge.send("sendCodeCollab", {
                    VX: Uk.b.Cursor,
                    YX: wk,
                    cX: ek.anchor,
                    AX: ek.head
                  })
                }
                destroy() {
                  this.destroyed = !0, rk.k.unsubscribe(this.subToken), rk.k.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, fk.b)({
              startVersion: kk,
              clientID: ek
            }), ik]
          }(ue, Ke, Vk.docKey, Vk.httpConfig, (kk => {
            var ek;
            null === (ek = Je.current) || void 0 === ek || ek.call(Je, kk)
          }), uk));
          const kk = function(kk, ek) {
            const Ck = (0, Uk.t)(kk);
            return {
              extensions: [Ok],
              connect(kk) {
                if (ek) {
                  const Ck = ek.map((kk => tk.of({
                    playerId: kk.playerId,
                    playerName: kk.playerName,
                    colour: kk.colour,
                    anchor: kk.anchor,
                    head: kk.head,
                    lastMoved: Date.now()
                  })));
                  Ck.length > 0 && kk.dispatch({
                    effects: Ck
                  })
                }
                const Xk = rk.k.subscribe("codeCollab", (ek => {
                    if (ek.docKey === Ck)
                      if (ek.type === Uk.f.RemoteCursor) kk.dispatch({
                        effects: tk.of({
                          playerId: ek.playerId,
                          playerName: ek.playerName,
                          colour: ek.colour,
                          anchor: ek.anchor,
                          head: ek.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (ek.type === Uk.f.Presence) {
                      const Ck = JSON.parse(ek.peers),
                        Xk = new Set(Ck.map((kk => kk.playerId))),
                        Sk = kk.state.field(Ok),
                        Tk = [];
                      for (const [kk] of Sk.cursors) Xk.has(kk) || Tk.push(Wk.of(kk));
                      Tk.length > 0 && kk.dispatch({
                        effects: Tk
                      })
                    }
                  })),
                  Sk = setInterval((() => {
                    kk.dom.isConnected ? kk.dispatch({
                      effects: Hk.of(Date.now())
                    }) : clearInterval(Sk)
                  }), Ik);
                return () => {
                  rk.k.unsubscribe(Xk), clearInterval(Sk)
                }
              }
            }
          }(Vk.docKey, Vk.existingCursors);
          ik.push(...kk.extensions), Re.current = kk.connect
        } else Re.current = null;
        return ik
      }), [ek, Ye, vk, ue, Ke, Me, Fk, ee, Ce, uk, we, ie, fe, Ze, qe, Ve]);
      if (!Ye || !gk && !ee) return (0, hC.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, hC.jsx)(ck.b, {})
      });
      const De = ee ? `plugin-${ee}-${null!==Ce&&void 0!==Ce?Ce:"index.ts"}` : gk ? `collab-${gk.clientID}` : `local-${ek}`;
      return (0, hC.jsx)(Tk.n, {
        value: ee ? null !== Xe && void 0 !== Xe ? Xe : "" : Ck,
        onChange: ik,
        extensions: ze,
        className: "CodeEditorContent",
        theme: mk ? Ne : "dark",
        editable: uk && !ee,
        basicSetup: XX,
        onCreateEditor: kk => {
          var ek;
          Pe.current = kk, ye.current = null !== (ek = null === gk || void 0 === gk ? void 0 : gk.clientID) && void 0 !== ek ? ek : null, Le(kk), Ue.current && Ue.current(), Re.current && (Ue.current = Re.current(kk))
        }
      }, De)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);