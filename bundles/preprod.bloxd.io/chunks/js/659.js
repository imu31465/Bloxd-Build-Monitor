export const id = 659;
export const ids = [659];
export const modules = {
  57308: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Ep
    });
    var Lt = ht(57317),
      Rt = ht(57372),
      At = ht(57381),
      bt = ht(64),
      Ut = ht(77),
      Gt = ht(57396),
      et = ht(57402),
      kt = ht(7116),
      mt = ht(57409),
      Tt = ht(2353),
      Ot = ht(57417),
      rt = ht(57432),
      ft = ht.n(rt),
      Kt = ht(57385),
      it = ht(57392),
      qt = ht(1771),
      ot = ht(40959),
      It = ht(752),
      Qt = ht(3939),
      Yt = ht(39899),
      Bt = ht(1760),
      Dt = ht(723),
      Mt = ht(1452),
      Ct = ht(57471),
      jt = ht(57322),
      lt = ht(57327),
      Xt = ht(2391),
      st = ht(3132),
      dt = ht(26),
      Wt = ht(1348);
    const ut = 1e4,
      Pt = 250,
      gt = 250;
    var Ft = ht(57347);
    const nt = 50,
      vt = 100;
    const Zt = 2e3,
      yt = jt.H.define(),
      Nt = jt.H.define(),
      wt = jt.H.define();
    class xt extends lt.m {
      constructor(tt, pt, ht) {
        super(), this.colour = tt, this.playerName = pt, this.showName = ht
      }
      toDOM() {
        const tt = document.createElement("span");
        tt.className = "cm-remote-cursor-wrapper", tt.style.borderLeftColor = this.colour;
        const pt = document.createElement("span");
        if (pt.className = "cm-remote-cursor", pt.style.borderLeftColor = this.colour, tt.appendChild(pt), this.showName) {
          const pt = document.createElement("span");
          pt.className = "cm-remote-cursor-name", pt.style.backgroundColor = this.colour, pt.textContent = this.playerName, tt.appendChild(pt)
        }
        return tt
      }
      eq(tt) {
        return this.colour === tt.colour && this.playerName === tt.playerName && this.showName === tt.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ht(tt, pt) {
      const ht = [],
        Lt = [];
      for (const [, bt] of tt) {
        const tt = pt - bt.lastMoved < Zt;
        if (ht.push({
            pos: bt.head,
            decoration: lt.c.widget({
              widget: new xt(bt.colour, bt.playerName, tt),
              side: 1
            })
          }), bt.anchor !== bt.head) {
          const tt = Math.min(bt.anchor, bt.head),
            pt = Math.max(bt.anchor, bt.head);
          Lt.push({
            from: tt,
            to: pt,
            decoration: lt.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${bt.colour}33`
              }
            })
          })
        }
      }
      const Rt = new jt.A,
        At = [];
      for (const bt of ht) At.push({
        bias: 1,
        deco: bt.decoration,
        from: bt.pos,
        to: bt.pos
      });
      for (const bt of Lt) At.push({
        bias: 0,
        deco: bt.decoration,
        from: bt.from,
        to: bt.to
      });
      At.sort(((tt, pt) => tt.from - pt.from || tt.deco.startSide - pt.deco.startSide || tt.bias - pt.bias));
      for (const bt of At) Rt.add(bt.from, bt.to, bt.deco);
      return Rt.finish()
    }
    const Vt = jt.K.define({
      create: () => ({
        cursors: new Map,
        Mp: lt.c.none
      }),
      update(tt, pt) {
        let ht = tt.cursors,
          Lt = !1;
        if (pt.docChanged) {
          const tt = new Map;
          for (const [Lt, Rt] of ht) tt.set(Lt, {
            ...Rt,
            anchor: pt.changes.mapPos(Rt.anchor, 1),
            head: pt.changes.mapPos(Rt.head, 1)
          });
          ht = tt, Lt = !0
        }
        for (const Rt of pt.effects)
          if (Rt.is(yt)) {
            if (!Number.isInteger(Rt.value.anchor) || !Number.isInteger(Rt.value.head)) {
              console.warn(`Code Editor: ignored player ${Rt.value.playerId}'s cursor at ${Rt.value.anchor}-${Rt.value.head}`);
              continue
            }
            const At = pt.state.doc.length,
              bt = {
                ...Rt.value,
                anchor: Math.min(Rt.value.anchor, At),
                head: Math.min(Rt.value.head, At)
              };
            ht === tt.cursors && (ht = new Map(ht)), ht.set(bt.playerId, bt), Lt = !0
          } else Rt.is(Nt) ? ht.has(Rt.value) && (ht === tt.cursors && (ht = new Map(ht)), ht.delete(Rt.value), Lt = !0) : Rt.is(wt) && (Lt = !0);
        return Lt ? {
          cursors: ht,
          Mp: Ht(ht, Date.now())
        } : tt
      },
      provide: tt => lt.g.Mp.from(tt, (tt => tt.Mp))
    });
    const ct = jt.H.define(),
      zt = lt.c.mark({
        class: "CodeInsertFlash"
      }),
      Et = jt.K.define({
        create: () => lt.c.none,
        update(tt, pt) {
          let ht = tt.map(pt.changes);
          for (const Lt of pt.effects) Lt.is(ct) && (ht = Lt.value ? lt.c.set(zt.range(Lt.value.from, Lt.value.to)) : lt.c.none);
          return ht
        },
        provide: tt => lt.g.Mp.from(tt)
      }),
      St = jt.K.define({
        create: () => !1,
        update: (tt, pt) => tt || void 0 !== pt.annotation(jt.Q.userEvent) && !pt.annotation(jt.Q.remote)
      }),
      Jt = [Et, St];

    function tp(tt) {
      return tt.field(St)
    }
    const pp = 3e4;

    function hp(tt, pt) {
      const ht = (0, bt.useRef)(null);
      (0, bt.useEffect)((() => {
        var tt;
        (null === (tt = ht.current) || void 0 === tt ? void 0 : tt.path) !== pt && (ht.current = null)
      }), [pt]);
      const Lt = tt => {
        var Lt;
        const Rt = ht.current;
        if (null === tt || void 0 === tt || !tt.dom.isConnected || !Rt || Rt.path !== pt) return;
        ht.current = null;
        const {
          km: bt
        } = Rt;
        if (bt && null !== bt.text && performance.now() - bt.at < pp) {
          const pt = function(tt, pt) {
            if (tt === pt) return null;
            const ht = Math.min(tt.length, pt.length);
            let Lt = 0;
            for (; Lt < ht && tt[Lt] === pt[Lt];) Lt++;
            let Rt = 0;
            for (; Rt < ht - Lt && tt[tt.length - 1 - Rt] === pt[pt.length - 1 - Rt];) Rt++;
            return {
              from: Lt,
              to: tt.length - Rt,
              insert: pt.slice(Lt, pt.length - Rt)
            }
          }(tt.state.doc.toString(), bt.text);
          null !== pt && tt.dispatch({
            changes: pt,
            userEvent: bt.placed ? "input" : void 0
          })
        }
        const {
          doc: Ut
        } = tt.state, Gt = Ut.line(Math.min(Math.max(Rt.line, 1), Ut.lines)), et = Gt.from + Math.min(null !== (Lt = Rt.column) && void 0 !== Lt ? Lt : 0, Gt.length);
        tt.dispatch({
          selection: {
            anchor: et
          },
          effects: At.b.scrollIntoView(et, {
            y: "center"
          }),
          userEvent: null !== bt && void 0 !== bt && bt.placed ? "select" : void 0
        }), !1 !== (null === bt || void 0 === bt ? void 0 : bt.focused) && tt.focus()
      };
      return (0, Bt.e)("CodeEditorGoToLine", (pt => {
        ht.current = pt, Lt(tt.current)
      })), (0, Bt.e)("CodeEditorKeepEdits", (() => {
        const Lt = tt.current;
        if (null === Lt || !Lt.dom.isConnected || null === pt) return;
        const {
          doc: Rt,
          selection: At
        } = Lt.state, {
          head: bt
        } = At.main, Ut = Rt.lineAt(bt), Gt = {
          text: (0, Ct.j)(Lt.state).length > 0 ? Rt.toString() : null,
          at: performance.now(),
          focused: Lt.hasFocus,
          placed: tp(Lt.state)
        };
        ht.current = {
          path: pt,
          line: Ut.number,
          column: bt - Ut.from,
          km: Gt
        }
      })), tt => {
        var Rt;
        const At = ht.current;
        !1 === (null === At || void 0 === At || null === (Rt = At.km) || void 0 === Rt ? void 0 : Rt.focused) && At.path === pt || tt.focus(), Lt(tt)
      }
    }
    var Lp = ht(4871),
      Rp = ht(1418);

    function Ap(tt, pt) {
      const {
        t: ht
      } = (0, Rp.A)();
      (0, Bt.e)("CodeEditorInsertText", (Lt => {
        let {
          text: Rt,
          focus: At
        } = Lt;
        const bt = tt.current,
          Ut = null !== bt && void 0 !== bt && bt.dom.isConnected ? function(tt, pt) {
            if (!tp(tt)) return null;
            const {
              from: ht,
              to: Lt
            } = tt.selection.main, Rt = ht + pt.length;
            return {
              changes: {
                from: ht,
                to: Lt,
                insert: pt
              },
              selection: {
                anchor: Rt
              },
              effects: [lt.g.scrollIntoView(Rt, {
                y: "center"
              }), ct.of({
                from: ht,
                to: Rt
              })],
              userEvent: "input"
            }
          }(bt.state, Rt) : null;
        null !== bt && null !== Ut ? (bt.dispatch(Ut), At && bt.focus(), setTimeout((() => {
          bt.dom.isConnected && bt.dispatch({
            effects: ct.of(null)
          })
        }), 1500)) : (0, Lp.h)(Rt).then((() => {
          pt({
            message: ht("codeEditorWorld:pickCopied", {
              coords: Rt
            }),
            type: "success"
          })
        }), (tt => {
          console.error("Pick could not copy the coordinates", tt), pt({
            message: ht("codeEditorWorld:pickPlaceCursor", {
              coords: Rt
            }),
            type: "warning"
          })
        }))
      }))
    }
    var bp = ht(57364);
    const Up = "#e45649",
      Gp = "#383a42",
      ep = "#696c77",
      kp = "#986801",
      mp = "#e5e5e6",
      Tp = "#fafafa",
      Op = "#eaeaeb",
      rp = "#526fff",
      fp = lt.g.theme({
        "&": {
          color: Gp,
          backgroundColor: Tp
        },
        ".cm-content": {
          caretColor: rp
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: rp
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Gp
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
          backgroundColor: Tp,
          color: ep,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: mp
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Op
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Op,
          borderBottomColor: Op
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: mp,
            color: Gp
          }
        }
      }, {
        dark: !1
      }),
      Kp = Ft.d.define([{
        tag: bp.i.keyword,
        color: "#a626a4"
      }, {
        tag: [bp.i.name, bp.i.deleted, bp.i.character, bp.i.propertyName, bp.i.macroName],
        color: Up
      }, {
        tag: [bp.i.function(bp.i.variableName), bp.i.labelName],
        color: "#4078f2"
      }, {
        tag: [bp.i.color, bp.i.constant(bp.i.name), bp.i.standard(bp.i.name)],
        color: kp
      }, {
        tag: [bp.i.definition(bp.i.name), bp.i.separator],
        color: Gp
      }, {
        tag: [bp.i.typeName, bp.i.className, bp.i.number, bp.i.changed, bp.i.annotation, bp.i.modifier, bp.i.self, bp.i.namespace],
        color: "#c18401"
      }, {
        tag: [bp.i.operator, bp.i.operatorKeyword, bp.i.url, bp.i.escape, bp.i.regexp, bp.i.link, bp.i.special(bp.i.string)],
        color: "#0184bc"
      }, {
        tag: [bp.i.meta, bp.i.comment],
        color: ep
      }, {
        tag: bp.i.strong,
        fontWeight: "bold"
      }, {
        tag: bp.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: bp.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: bp.i.link,
        color: ep,
        textDecoration: "underline"
      }, {
        tag: bp.i.heading,
        fontWeight: "bold",
        color: Up
      }, {
        tag: [bp.i.atom, bp.i.bool, bp.i.special(bp.i.variableName)],
        color: kp
      }, {
        tag: [bp.i.processingInstruction, bp.i.string, bp.i.inserted],
        color: "#50a14f"
      }, {
        tag: bp.i.invalid,
        color: "#000000"
      }]),
      ip = [fp, (0, Ft.jb)(Kp)];
    var qp = ht(41055),
      op = ht(57480);
    const Ip = At.e.define(),
      Qp = At.f.define({
        create: () => !1,
        update(tt, pt) {
          for (const ht of pt.effects) ht.is(Ip) && (tt = ht.value);
          return tt
        }
      }),
      Yp = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Bp(tt, pt) {
      return [Qp, At.h.fromClass(class {
        constructor(tt) {
          this.view = tt, this.onDown = tt => {
            const pt = tt.target instanceof Element && null !== tt.target.closest(".cm-tooltip");
            0 !== tt.button || pt || this.view.state.field(Qp) || this.view.dispatch({
              effects: Ip.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Qp) && this.view.dispatch({
              effects: Ip.of(!1)
            })
          }, tt.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), At.p.compute(["selection", Qp], (ht => function(tt, pt, ht) {
        const Lt = tt.selection.main;
        return Lt.empty || tt.field(Qp) || tt.sliceDoc(Lt.from, Lt.to).trim().length < 2 ? null : {
          pos: Lt.from,
          above: !0,
          create: tt => {
            const Lt = document.createElement("div");
            Lt.className = "CodeSelectionActions", Lt.setAttribute("role", "toolbar"), Lt.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Rt,
                label: At
              }
              of Yp) {
              if (!ht && "explain" !== Rt) continue;
              const bt = document.createElement("button");
              bt.type = "button", bt.textContent = At, "change" !== Rt && (bt.title = op.c, bt.dataset.asksAi = "true"), bt.addEventListener("mousedown", (tt => {
                tt.preventDefault()
              })), bt.addEventListener("click", (() => {
                const ht = tt.state.selection.main;
                if (ht.empty) return;
                const Lt = {
                  action: Rt,
                  path: pt,
                  fromLine: tt.state.doc.lineAt(ht.from).number,
                  toLine: tt.state.doc.lineAt(ht.to > ht.from && tt.state.doc.lineAt(ht.to).from === ht.to ? ht.to - 1 : ht.to).number,
                  text: tt.state.sliceDoc(ht.from, ht.to)
                };
                dt.m.bm("WorldCodeAiSelection", Lt), tt.dispatch({
                  selection: {
                    anchor: ht.to
                  }
                })
              })), Lt.appendChild(bt)
            }
            return {
              dom: Lt
            }
          }
        }
      }(ht, tt, pt)))]
    }

    function Dp(tt, pt, ht) {
      const Lt = ht || "\n",
        Rt = tt.getSourceFile(pt);
      (null === Rt || void 0 === Rt ? void 0 : Rt.text) !== Lt && (Rt && tt.deleteFile(pt), tt.createFile(pt, Lt))
    }
    const Mp = new WeakMap;

    function Cp(tt, pt) {
      let ht;
      const Lt = new Map;
      return Rt => {
        var At, bt, Ut;
        null === (At = ht) || void 0 === At || At.disconnect(), ht = new lp;
        const Gt = ht.whenVisible,
          et = tt.languageService.getCompletionsAtPosition(pt, Rt.pos, {}),
          kt = tt.getSourceFile(pt);
        if (!et) return {
          from: Rt.pos,
          options: []
        };
        let mt = null !== (bt = null === (Ut = et.optionalReplacementSpan) || void 0 === Ut ? void 0 : Ut.start) && void 0 !== bt ? bt : Rt.pos;
        if (!et.optionalReplacementSpan) {
          const tt = Rt.state.doc.sliceString(0, Rt.pos);
          for (; mt > 0 && /[\w$]/.test(tt[mt - 1]);) mt--
        }
        const Tt = et.entries.filter((tt => tt.kind !== ft().ScriptElementKind.warning));
        return {
          from: mt,
          options: Tt.map((ht => {
            var At, bt, Ut, et;
            const Tt = null !== (At = null === (bt = ht.replacementSpan) || void 0 === bt ? void 0 : bt.start) && void 0 !== At ? At : mt,
              Ot = ht.replacementSpan ? ht.replacementSpan.start + ht.replacementSpan.length : Rt.pos,
              rt = null !== (Ut = ht.insertText) && void 0 !== Ut ? Ut : ht.name;
            let Kt;
            const it = () => (Kt || tt.getSourceFile(pt) !== kt || (Kt = tt.languageService.getCompletionEntryDetails(pt, Rt.pos, ht.name, {}, ht.source, {}, ht.data)), Kt),
              qt = {
                label: ht.name,
                info: () => {
                  var tt;
                  const pt = ft().displayPartsToString(null === (tt = it()) || void 0 === tt ? void 0 : tt.documentation);
                  return pt ? document.createTextNode(pt) : null
                },
                apply: tt => {
                  tt.dispatch({
                    changes: {
                      from: Tt,
                      to: Ot,
                      insert: rt
                    },
                    selection: {
                      anchor: Tt + rt.length
                    }
                  })
                }
              };
            return Mp.set(qt, {
              details: it,
              whenVisible: Gt,
              knownType: Lt,
              typeKey: `${ht.name}\0${null!==(et=ht.source)&&void 0!==et?et:""}`
            }), qt
          }))
        }
      }
    }
    const jp = {
      position: 80,
      render(tt) {
        const pt = Mp.get(tt);
        if (!pt) return null;
        const ht = document.createElement("span");
        return ht.className = "cm-completionDetail", ht.textContent = pt.knownType.get(pt.typeKey) || "\xa0", pt.whenVisible(ht, (() => {
          const tt = pt.details();
          if (tt) {
            const Lt = ft().displayPartsToString(tt.displayParts);
            pt.knownType.set(pt.typeKey, Lt), ht.textContent = Lt || "\xa0"
          }
        })), ht
      }
    };
    class lp {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((tt => {
          for (const Lt of tt) {
            var pt, ht;
            if (Lt.isIntersecting) null === (pt = this.observer) || void 0 === pt || pt.unobserve(Lt.target), null === (ht = this.callbacks.get(Lt.target)) || void 0 === ht || ht()
          }
        })), this.whenVisible = (tt, pt) => {
          this.observer ? (this.callbacks.set(tt, pt), this.observer.observe(tt)) : pt()
        }
      }
      disconnect() {
        var tt;
        null === (tt = this.observer) || void 0 === tt || tt.disconnect()
      }
    }
    var Xp = ht(1504);
    const sp = new Set(["(", "{", "[", "<"]),
      dp = new Set([")", "}", "]", ">"]),
      Wp = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Pp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function ht(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = [];
        for (const Rt of tt) {
          let tt;
          tt = "punctuation" === Rt.kind ? Wp.text : "parameterName" === Rt.kind ? Wp.parameterName : pt, Lt.push({
            str: Rt.text,
            style: {
              color: tt,
              opacity: ht ? .5 : void 0
            }
          })
        }
        return Lt
      }
      const Lt = [];
      if (Lt.push(...ht(tt.prefixDisplayParts, Wp.text)), tt.parameters.length > 0) {
        Lt.push("\n");
        for (let Rt = 0; Rt < tt.parameters.length; Rt++) {
          const At = tt.parameters[Rt];
          Lt.push("\t"), Lt.push(...ht(At.displayParts, Wp.parameter, null !== pt && Rt !== pt)), Lt.push("\n")
        }
      }
      return Lt.push(...ht(tt.suffixDisplayParts, Wp.suffix)), tt.documentation && (Lt.push("\n\n"), Lt.push(...ht(tt.documentation, Wp.docs))), Lt
    }
    var gp = function(tt) {
      return tt[tt.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", tt[tt.DuplicateIdentifier = 2300] = "DuplicateIdentifier", tt
    }(gp || {});
    const Fp = new Set([gp.DuplicateIdentifier]),
      np = new Set([gp.VariableDefinedElsewhere]),
      vp = new Set([]),
      Zp = "/index.js";

    function yp(tt) {
      return "/" + tt
    }

    function Np(tt) {
      return !!tt && ((0, Qt.q)(tt) || (0, Qt.m)(tt))
    }

    function wp(tt, pt, ht) {
      return () => {
        let Lt = [...pt.languageService.getSemanticDiagnostics(ht), ...pt.languageService.getSyntacticDiagnostics(ht)];
        return Lt = Lt.filter((tt => !(0, Dt.I)(tt.start) && !(0, Dt.I)(tt.length) && !Fp.has(tt.code))), tt || (Lt = Lt.filter((tt => !np.has(tt.code)))), Lt.map((tt => ({
          from: tt.start,
          to: tt.start + tt.length,
          message: "string" === typeof tt.messageText ? tt.messageText : tt.messageText.messageText,
          severity: vp.has(tt.code) ? "warning" : "error"
        })))
      }
    }

    function xp(tt) {
      return pt => {
        const ht = document.createElement("div");
        ht.className = "CodeEditorTooltip";
        let Lt = !1;
        return queueMicrotask((() => {
          Lt || (Ut.render((0, Xp.jsx)(Tt.c, {
            text: tt
          }), ht), pt.requestMeasure())
        })), {
          dom: ht,
          destroy() {
            Lt = !0, queueMicrotask((() => {
              Ut.unmountComponentAtNode(ht)
            }))
          }
        }
      }
    }

    function Hp(tt, pt, ht) {
      return Lt => {
        var Rt;
        if (!pt) return [];
        const At = null === (Rt = Lt.selection.CK[0]) || void 0 === Rt ? void 0 : Rt.head;
        if (void 0 === At) return [];
        const bt = tt.languageService.getSignatureHelpItems(ht, At, {});
        if (!bt || !bt.items.length) return [];
        const Ut = bt.applicableSpan.start - bt.items[0].prefixDisplayParts.map((tt => tt.text)).join("").length,
          Gt = bt.applicableSpan.start,
          et = Lt.doc.lineAt(At),
          kt = et.from,
          mt = Math.min(et.to, At);
        let Tt, Ot;
        return Ut < kt ? (Tt = kt, Ot = mt) : (Tt = Ut, Ot = Gt), [{
          pos: Tt,
          end: Ot,
          above: !1,
          create: xp(Pp(bt.items[0], bt.argumentIndex))
        }]
      }
    }

    function Vp(tt, pt) {
      return (ht, Lt, Rt) => {
        const At = tt.languageService.getQuickInfoAtPosition(pt, Lt);
        if (!At) return [];
        const bt = At.textSpan.start,
          Ut = At.textSpan.start + At.textSpan.length;
        if (Lt < bt || Lt >= Ut) return [];
        if (At.kind === ft().ScriptElementKind.memberFunctionElement || At.kind === ft().ScriptElementKind.variableElement && "declare" === At.kindModifiers) {
          const tt = At.displayParts.findIndex((tt => "space" === tt.kind)); - 1 !== tt && (At.displayParts = At.displayParts.slice(tt));
          const pt = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            ht = At.displayParts.findIndex((tt => "punctuation" === tt.kind && "(" === tt.text)); - 1 !== ht && (pt.prefixDisplayParts = At.displayParts.slice(0, ht + 1), At.displayParts = At.displayParts.slice(ht + 1));
          const Lt = At.displayParts.findLastIndex((tt => "punctuation" === tt.kind && ")" === tt.text)); - 1 !== Lt && (pt.suffixDisplayParts = At.displayParts.slice(Lt), At.displayParts = At.displayParts.slice(0, Lt));
          let Rt = 0,
            Gt = [];
          for (const bt of At.displayParts)
            if (sp.has(bt.text) ? Rt++ : dp.has(bt.text) && Rt--, "lineBreak" !== bt.kind) {
              if ("space" === bt.kind) {
                if (0 === Gt.length) continue;
                Gt.push({
                  kind: "space",
                  text: " "
                })
              } else Gt.push(bt);
              0 === Rt && "," === bt.text && (pt.parameters.push({
                displayParts: Gt
              }), Gt = [])
            } return Gt.length > 0 && pt.parameters.push({
            displayParts: Gt
          }), pt.documentation = At.documentation, [{
            pos: bt,
            end: Ut,
            above: !0,
            create: xp(Pp(pt))
          }]
        }
        const Gt = [];
        for (const tt of At.displayParts) Gt.push({
          str: tt.text,
          style: {
            color: Wp.text
          }
        });
        if (At.documentation) {
          Gt.push("\n\n");
          for (const tt of At.documentation) Gt.push({
            str: tt.text,
            style: {
              color: Wp.docs
            }
          })
        }
        return [{
          pos: bt,
          end: Ut,
          above: !0,
          create: xp(Gt)
        }]
      }
    }
    const cp = {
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
      semicolons: ft().SemicolonPreference.Insert
    };
    const zp = At.e.define(),
      ap = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Ep(tt) {
      let {
        isLobbyCode: pt,
        code: ht,
        onChange: Ut,
        canEditCode: Tt,
        setTemporaryMessage: rt,
        close: Dt,
        showTooltips: xt,
        lightMode: Ht,
        collabState: ct,
        onRemoteDocChange: zt,
        files: Et,
        activePath: St,
        pluginName: tp,
        pluginFile: pp,
        pluginSource: Lp,
        setActiveDocReplacer: Rp,
        showAiHints: bp,
        canAiChangeCode: Up = Tt
      } = tt;
      const [Gp, ep] = (0, bt.useState)(null), kp = null === ct || void 0 === ct ? void 0 : ct.version, mp = null === ct || void 0 === ct ? void 0 : ct.clientID, Tp = (0, bt.useRef)({
        isLobbyCode: pt,
        files: Et,
        code: ht,
        activePath: St
      }), Op = (0, bt.useRef)(zt);
      Op.current = zt;
      const rp = (0, bt.useRef)(null),
        fp = (0, bt.useRef)(ct);
      fp.current = ct;
      const Kp = (0, bt.useRef)(null),
        op = (0, bt.useRef)(null),
        Ip = (0, bt.useRef)(null),
        Qp = (0, bt.useRef)(Dt);
      Qp.current = Dt;
      const Yp = (0, bt.useRef)(ht);
      Yp.current = ht;
      const Mp = (0, bt.useRef)(Lp);
      Mp.current = Lp;
      const lp = function(tt, pt, ht, Lt) {
        return ht ? `/plugin-preview/${ht}/${null!==Lt&&void 0!==Lt?Lt:"index.ts"}` : tt ? yp(null !== pt && void 0 !== pt ? pt : It.f) : Zp
      }(pt, St, tp, pp);
      (0, bt.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: tt,
            files: pt,
            code: ht,
            activePath: Lt
          } = Tp.current, Rt = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: ft().ModuleKind.ESNext,
            moduleResolution: ft().ModuleResolutionKind.Bundler,
            target: ft().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(ot.c).map((tt => [tt.specifier, [tt.typesVfsPath]])))
            }
          }, At = new Map, bt = [];
          if (tt) {
            const tt = null !== pt && void 0 !== pt ? pt : {
              [It.f]: ht || "\n"
            };
            for (const [pt, ht] of Object.entries(tt)) {
              const tt = yp(pt);
              At.set(tt, ht || "\n"), bt.push(tt)
            }
            const Rt = yp(null !== Lt && void 0 !== Lt ? Lt : It.f);
            At.has(Rt) ? At.set(Rt, ht || "\n") : (At.set(Rt, ht || "\n"), bt.push(Rt)), At.set("/node_modules/@bloxd/index.d.ts", kt.default), bt.push("/node_modules/@bloxd/index.d.ts");
            for (const pt of Object.values(ot.c)) {
              At.set(pt.typesVfsPath, pt.types), bt.push(pt.typesVfsPath);
              for (const [tt, ht] of Object.entries(pt.files)) {
                const Lt = `/plugin-preview/${pt.name}/${tt}`;
                At.set(Lt, ht || "\n"), bt.push(Lt)
              }
            }
          } else At.set(Zp, ht || "\n"), bt.push(Zp);
          At.set("/globals.d.ts", tt ? et.e : Gt.e), At.set("/lib.d.ts", mt.b), bt.push("/globals.d.ts", "/lib.d.ts");
          const Ut = Ot.b(At),
            Tt = Ot.f(Ut, bt, ft(), Rt);
          ep({
            jm: Tt,
            fsMap: At
          })
        }()
      }), []), (0, bt.useEffect)((() => {
        var tt, Lt;
        if (!Gp || !pt) return;
        const {
          jm: Rt,
          fsMap: At
        } = Gp;
        if (function(tt, pt, ht) {
            const Lt = new Set;
            for (const [Rt, At] of Object.entries(ht)) {
              const ht = yp(Rt);
              Lt.add(ht);
              const bt = At || "\n";
              pt.get(ht) !== bt && (pt.set(ht, bt), Dp(tt, ht, bt))
            }
            for (const Rt of [...pt.keys()]) "/globals.d.ts" === Rt || "/lib.d.ts" === Rt || Rt.startsWith("/node_modules/") || Rt.startsWith("/plugin-preview/") || Lt.has(Rt) || (pt.delete(Rt), tt.getSourceFile(Rt) && tt.deleteFile(Rt))
          }(Rt, At, null !== Et && void 0 !== Et ? Et : {
            [It.f]: ht || "\n"
          }), tp) return void Dp(Rt, lp, Lp || "\n");
        const bt = null !== (tt = null === (Lt = rp.current) || void 0 === Lt ? void 0 : Lt.state.doc.toString()) && void 0 !== tt ? tt : ht;
        Dp(Rt, lp, bt || "\n")
      }), [Et, St, Gp, tp, Lp, lp, ht, pt]), (0, bt.useEffect)((() => {
        if (!Gp) return;
        const {
          jm: tt
        } = Gp;
        Dp(tt, lp, (tp ? Lp : ht) || "\n")
      }), [ht, tp, Lp, lp, Gp]), (0, bt.useEffect)((() => () => {
        op.current && (op.current(), op.current = null)
      }), []), (0, bt.useEffect)((() => (Rp(((tt, pt) => {
        if (tp) return !1;
        const ht = rp.current,
          Lt = fp.current,
          Rt = Lt ? (0, Qt.z)(Lt.docKey) : null;
        if (!ht || !Lt || Kp.current !== Lt.clientID || tt !== Rt) return !1;
        const At = ht.state.doc.toString();
        return At !== pt && ht.dispatch({
          changes: {
            from: 0,
            to: At.length,
            insert: pt
          }
        }), !0
      })), () => {
        rp.current = null, Kp.current = null, Rp(null)
      })), [Rp, tp]);
      const sp = pt ? tp ? null : null !== St && void 0 !== St ? St : It.f : qp.b,
        dp = hp(rp, sp);
      Ap(rp, rt), (0, Bt.e)("FormatCode", (() => {
        if (!Gp || !rp.current || tp) return;
        const {
          jm: tt,
          fsMap: ht
        } = Gp, Lt = tt.getSourceFile(lp).getFullText();
        let Rt = 0;
        if (pt && Et)
          for (const [pt, Ut] of Object.entries(Et)) pt !== (null !== St && void 0 !== St ? St : It.f) && (Rt += Ut.length);
        const At = function(tt, pt, ht, Lt, Rt) {
          const At = tt.languageService.getFormattingEditsForDocument(Lt, cp);
          if (!At.length) return Mt.d.error("Code is already formatted.");
          At.sort(((tt, pt) => pt.span.start - tt.span.start));
          let bt = tt.getSourceFile(Lt).getFullText();
          for (const Ut of At) bt = bt.slice(0, Ut.span.start) + Ut.oe + bt.slice(Ut.span.start + Ut.span.length);
          return bt !== (ht ? (0, Yt.m)(bt, Rt) : (0, Yt.i)(bt)) ? Mt.d.error("Formatting the code will go beyond the character limit.") : Mt.d.value(bt)
        }(tt, 0, pt, lp, Rt);
        if (At.isError()) return void rt({
          message: At.asError().message,
          type: "warning"
        });
        const bt = At.getValue();
        bt && (rp.current.dispatch({
          changes: {
            from: 0,
            to: Lt.length,
            insert: bt
          },
          selection: {
            anchor: bt.length
          }
        }), Dp(tt, lp, bt), Ut(bt))
      }));
      const Wp = (0, bt.useMemo)((() => {
        if (!Gp) return [];
        const {
          jm: tt,
          fsMap: ht
        } = Gp;
        ! function(tt, pt, ht, Lt) {
          if (tt.getSourceFile(ht)) return;
          const Rt = Lt || "\n";
          pt.set(ht, Rt), tt.createFile(ht, Rt)
        }(tt, ht, lp, (tp ? Mp.current : Yp.current) || "\n");
        const bt = pt && Np(tp ? null !== pp && void 0 !== pp ? pp : "index.ts" : St),
          Ut = [(0, Rt.d)({
            jsx: !1,
            typescript: bt
          }), At.d.highest(At.b.domEventHandlers({
            keydown: tt => "Escape" === tt.key ? (Qp.current(), tt.stopPropagation(), !0) : (tt.stopPropagation(), !1)
          })), (0, Lt.e)({
            override: [Cp(tt, lp)],
            addToOptions: [jp]
          }), lt.l.fromClass(class {
            constructor(tt) {
              this.view = tt, this.timeout = null, this.scheduleParse()
            }
            update(tt) {
              (tt.docChanged || tt.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const tt = this.view.viewport.to;
                (0, Ft.nb)(this.view.state, tt) || (0, Ft.L)(this.view, tt, nt) || this.scheduleParse()
              }), vt))
            }
          }), ...Jt, At.b.lineWrapping, At.f.define({
            create: Hp(tt, xt, lp),
            update(pt, ht) {
              const Lt = ht.effects.some((tt => tt.is(zp)));
              return ht.docChanged || ht.selection || Lt ? (Dp(tt, lp, ht.state.doc.toString()), Hp(tt, xt, lp)(ht.state)) : pt
            },
            provide: tt => At.p.computeN([tt], (pt => pt.field(tt)))
          }), (0, At.n)(Vp(tt, lp)), (0, it.f)(wp(pt, tt, lp)), At.h.fromClass(class {
            constructor(tt) {
              this.view = tt, this.searchPanel = null
            }
            update(tt) {
              const pt = tt.view.dom.querySelector(".cm-search");
              if (pt !== this.searchPanel) {
                if (this.searchPanel = pt, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (tt => {
                  "Escape" === tt.key && (0, Kt.c)(this.view), tt.stopPropagation()
                }))
              }
            }
          })];
        bp && !tp && Ut.push(Bp(pt ? null !== St && void 0 !== St ? St : It.f : qp.b, Up));
        const Gt = fp.current;
        if (Gt && !tp) {
          Ut.push(... function(tt, pt, ht, Lt, Rt) {
            let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const bt = (0, Qt.z)(ht),
              Ut = lt.l.fromClass(class {
                constructor(tt) {
                  this.view = tt, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = dt.m.subscribe("codeCollab", (tt => {
                    tt.docKey === bt && tt.type === Qt.g.Updates && (tt.updates ? this.applyUpdates(tt.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(tt) {
                  const pt = JSON.parse(tt).map((tt => ({
                    clientID: tt.clientID,
                    changes: jt.ChangeSet.fromJSON(tt.changes)
                  })));
                  pt.length > 0 && (this.view.dispatch((0, Ct.h)(this.view.state, pt)), Rt && Rt(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(tt) {
                  At && (tt.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const tt = (0, Ct.j)(this.view.state);
                  if (this.pushing || !tt.length) return;
                  const pt = Date.now() - this.lastPushTime;
                  if (pt < gt) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), gt - pt)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), ut);
                  const ht = (0, Ct.f)(this.view.state),
                    Rt = tt.map((tt => ({
                      clientID: tt.clientID,
                      changes: tt.changes.toJSON()
                    }))),
                    At = JSON.stringify(Rt);
                  At.length <= Qt.j ? Xt.gameBridge.send("sendCodeCollab", {
                    GR: Qt.e.Push,
                    eR: bt,
                    kR: ht,
                    fR: At
                  }) : (0, Wt.postJsonWithMetricsCookiesAndJsonResponse)(`${Lt.gsUrl}/code/collab-push`, st.p["collab-push"].toBuffer({
                    gameNameWithVariation: Lt.gameNameWithVariation,
                    lobbyName: Lt.lobbyName,
                    docKey: bt,
                    version: ht,
                    updates: At
                  }), {
                    retries: 0
                  }).catch((tt => {
                    console.error("[CodeCollab] HTTP push failed", tt)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const tt = (0, Ct.f)(this.view.state);
                  (0, Wt.postJsonWithMetricsCookiesAndJsonResponse)(`${Lt.gsUrl}/code/collab-pull`, st.p["collab-pull"].toBuffer({
                    gameNameWithVariation: Lt.gameNameWithVariation,
                    lobbyName: Lt.lobbyName,
                    docKey: bt,
                    fromVersion: tt
                  }), {
                    retries: 1
                  }).then((tt => {
                    this.destroyed || (tt.fullDoc ? dt.m.bm("codeCollabRejoin", {
                      docKey: bt,
                      doc: tt.fullDoc,
                      version: tt.version
                    }) : this.applyUpdates(tt.updates))
                  })).catch((tt => {
                    console.error("[CodeCollab] Pull failed", tt)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const tt = Date.now();
                  if (tt - this.lastCursorSent < Pt) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Pt)));
                  this.lastCursorSent = tt;
                  const pt = this.view.state.selection.main;
                  Xt.gameBridge.send("sendCodeCollab", {
                    GR: Qt.e.Cursor,
                    eR: bt,
                    oR: pt.anchor,
                    IR: pt.head
                  })
                }
                destroy() {
                  this.destroyed = !0, dt.m.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Ct.e)({
              startVersion: tt,
              clientID: pt
            }), Ut]
          }(kp, mp, Gt.docKey, Gt.httpConfig, (tt => {
            var pt;
            null === (pt = Op.current) || void 0 === pt || pt.call(Op, tt)
          }), Tt));
          const tt = function(tt, pt) {
            const ht = (0, Qt.z)(tt);
            return {
              extensions: [Vt],
              connect(tt) {
                if (pt) {
                  const ht = pt.map((tt => yt.of({
                    playerId: tt.playerId,
                    playerName: tt.playerName,
                    colour: tt.colour,
                    anchor: tt.anchor,
                    head: tt.head,
                    lastMoved: Date.now()
                  })));
                  ht.length > 0 && tt.dispatch({
                    effects: ht
                  })
                }
                const Lt = dt.m.subscribe("codeCollab", (pt => {
                    if (pt.docKey === ht)
                      if (pt.type === Qt.g.RemoteCursor) tt.dispatch({
                        effects: yt.of({
                          playerId: pt.playerId,
                          playerName: pt.playerName,
                          colour: pt.colour,
                          anchor: pt.anchor,
                          head: pt.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (pt.type === Qt.g.Presence) {
                      const ht = JSON.parse(pt.peers),
                        Lt = new Set(ht.map((tt => tt.playerId))),
                        Rt = tt.state.field(Vt),
                        At = [];
                      for (const [tt] of Rt.cursors) Lt.has(tt) || At.push(Nt.of(tt));
                      At.length > 0 && tt.dispatch({
                        effects: At
                      })
                    }
                  })),
                  Rt = setInterval((() => {
                    tt.dom.isConnected ? tt.dispatch({
                      effects: wt.of(Date.now())
                    }) : clearInterval(Rt)
                  }), Zt);
                return () => {
                  dt.m.unsubscribe(Lt), clearInterval(Rt)
                }
              }
            }
          }(Gt.docKey, Gt.existingCursors);
          Ut.push(...tt.extensions), Ip.current = tt.connect
        } else Ip.current = null;
        return Ut
      }), [pt, Gp, xt, kp, mp, lp, St, tp, pp, Tt, bp, Up]);
      if (!Gp || !ct && !tp) return (0, Xp.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Xp.jsx)(qt.b, {})
      });
      const Pp = tp ? `plugin-${tp}-${null!==pp&&void 0!==pp?pp:"index.ts"}` : ct ? `collab-${ct.clientID}` : `local-${pt}`;
      return (0, Xp.jsx)(At.j, {
        value: tp ? null !== Lp && void 0 !== Lp ? Lp : "" : ht,
        onChange: Ut,
        extensions: Wp,
        className: "CodeEditorContent",
        theme: Ht ? ip : "dark",
        editable: Tt && !tp,
        basicSetup: ap,
        onCreateEditor: tt => {
          var pt;
          rp.current = tt, Kp.current = null !== (pt = null === ct || void 0 === ct ? void 0 : ct.clientID) && void 0 !== pt ? pt : null, dp(tt), op.current && op.current(), Ip.current && (op.current = Ip.current(tt))
        }
      }, Pp)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);