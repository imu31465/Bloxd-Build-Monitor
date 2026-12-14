export const id = 349;
export const ids = [349];
export const modules = {
  54597: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Ko
    });
    var Zp = gp(54599),
      Tp = gp(54643),
      zp = gp(54645),
      Op = gp(64),
      Dp = gp(79),
      ap = gp(54669),
      Bp = gp(54672),
      Ip = gp(7392),
      lp = gp(54674),
      bp = gp(2552),
      jp = gp(54680),
      qp = gp(54693),
      Cp = gp.n(qp),
      ip = gp(54654),
      Up = gp(54661),
      rp = gp(1962),
      dp = gp(41666),
      Vp = gp(812),
      vp = gp(4234),
      Sp = gp(40725),
      Rp = gp(1946),
      Fp = gp(776),
      Ap = gp(1571),
      yp = gp(54754),
      sp = gp(54601),
      Jp = gp(54607),
      Lp = gp(2611),
      kp = gp(3415),
      Mp = gp(20),
      np = gp(1446);
    const Xp = 1e4,
      mp = 250,
      Wp = 250;
    var cp = gp(54629);
    const Gp = 50,
      wp = 100;
    const Pp = 2e3,
      Hp = sp.O.define(),
      Yp = sp.O.define(),
      xp = sp.O.define();
    class Qp extends Jp.q {
      constructor(pp, op, gp) {
        super(), this.colour = pp, this.playerName = op, this.showName = gp
      }
      toDOM() {
        const pp = document.createElement("span");
        pp.className = "cm-remote-cursor-wrapper", pp.style.borderLeftColor = this.colour;
        const op = document.createElement("span");
        if (op.className = "cm-remote-cursor", op.style.borderLeftColor = this.colour, pp.appendChild(op), this.showName) {
          const op = document.createElement("span");
          op.className = "cm-remote-cursor-name", op.style.backgroundColor = this.colour, op.textContent = this.playerName, pp.appendChild(op)
        }
        return pp
      }
      eq(pp) {
        return this.colour === pp.colour && this.playerName === pp.playerName && this.showName === pp.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ep(pp, op) {
      const gp = [],
        Zp = [];
      for (const [, Op] of pp) {
        const pp = op - Op.lastMoved < Pp;
        if (gp.push({
            pos: Op.head,
            decoration: Jp.c.widget({
              widget: new Qp(Op.colour, Op.playerName, pp),
              side: 1
            })
          }), Op.anchor !== Op.head) {
          const pp = Math.min(Op.anchor, Op.head),
            op = Math.max(Op.anchor, Op.head);
          Zp.push({
            from: pp,
            to: op,
            decoration: Jp.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Op.colour}33`
              }
            })
          })
        }
      }
      const Tp = new sp.C,
        zp = [];
      for (const Op of gp) zp.push({
        bias: 1,
        deco: Op.decoration,
        from: Op.pos,
        to: Op.pos
      });
      for (const Op of Zp) zp.push({
        bias: 0,
        deco: Op.decoration,
        from: Op.from,
        to: Op.to
      });
      zp.sort(((pp, op) => pp.from - op.from || pp.deco.startSide - op.deco.startSide || pp.bias - op.bias));
      for (const Op of zp) Tp.add(Op.from, Op.to, Op.deco);
      return Tp.finish()
    }
    const hp = sp.S.define({
      create: () => ({
        cursors: new Map,
        wZ: Jp.c.none
      }),
      update(pp, op) {
        let gp = pp.cursors,
          Zp = !1;
        if (op.docChanged) {
          const pp = new Map;
          for (const [Zp, Tp] of gp) pp.set(Zp, {
            ...Tp,
            anchor: op.changes.mapPos(Tp.anchor, 1),
            head: op.changes.mapPos(Tp.head, 1)
          });
          gp = pp, Zp = !0
        }
        for (const Tp of op.effects)
          if (Tp.is(Hp)) {
            if (!Number.isInteger(Tp.value.anchor) || !Number.isInteger(Tp.value.head)) {
              console.warn(`Code Editor: ignored player ${Tp.value.playerId}'s cursor at ${Tp.value.anchor}-${Tp.value.head}`);
              continue
            }
            const zp = op.state.doc.length,
              Op = {
                ...Tp.value,
                anchor: Math.min(Tp.value.anchor, zp),
                head: Math.min(Tp.value.head, zp)
              };
            gp === pp.cursors && (gp = new Map(gp)), gp.set(Op.playerId, Op), Zp = !0
          } else Tp.is(Yp) ? gp.has(Tp.value) && (gp === pp.cursors && (gp = new Map(gp)), gp.delete(Tp.value), Zp = !0) : Tp.is(xp) && (Zp = !0);
        return Zp ? {
          cursors: gp,
          wZ: Ep(gp, Date.now())
        } : pp
      },
      provide: pp => Jp.h.wZ.from(pp, (pp => pp.wZ))
    });
    const tp = sp.O.define(),
      ep = Jp.c.mark({
        class: "CodeInsertFlash"
      }),
      fp = sp.S.define({
        create: () => Jp.c.none,
        update(pp, op) {
          let gp = pp.map(op.changes);
          for (const Zp of op.effects) Zp.is(tp) && (gp = Zp.value ? Jp.c.set(ep.range(Zp.value.from, Zp.value.to)) : Jp.c.none);
          return gp
        },
        provide: pp => Jp.h.wZ.from(pp)
      }),
      Kp = sp.S.define({
        create: () => !1,
        update: (pp, op) => pp || void 0 !== op.annotation(sp.W.userEvent) && !op.annotation(sp.W.remote)
      }),
      Np = [fp, Kp];

    function po(pp) {
      return pp.field(Kp)
    }
    const oo = 3e4;

    function go(pp, op) {
      const gp = (0, Op.useRef)(null);
      (0, Op.useEffect)((() => {
        var pp;
        (null === (pp = gp.current) || void 0 === pp ? void 0 : pp.path) !== op && (gp.current = null)
      }), [op]);
      const Zp = pp => {
        var Zp;
        const Tp = gp.current;
        if (null === pp || void 0 === pp || !pp.dom.isConnected || !Tp || Tp.path !== op) return;
        gp.current = null;
        const {
          Ol: Op
        } = Tp;
        if (Op && null !== Op.text && performance.now() - Op.at < oo) {
          const op = function(pp, op) {
            if (pp === op) return null;
            const gp = Math.min(pp.length, op.length);
            let Zp = 0;
            for (; Zp < gp && pp[Zp] === op[Zp];) Zp++;
            let Tp = 0;
            for (; Tp < gp - Zp && pp[pp.length - 1 - Tp] === op[op.length - 1 - Tp];) Tp++;
            return {
              from: Zp,
              to: pp.length - Tp,
              insert: op.slice(Zp, op.length - Tp)
            }
          }(pp.state.doc.toString(), Op.text);
          null !== op && pp.dispatch({
            changes: op,
            userEvent: Op.placed ? "input" : void 0
          })
        }
        const {
          doc: Dp
        } = pp.state, ap = Dp.line(Math.min(Math.max(Tp.line, 1), Dp.lines)), Bp = ap.from + Math.min(null !== (Zp = Tp.column) && void 0 !== Zp ? Zp : 0, ap.length);
        pp.dispatch({
          selection: {
            anchor: Bp
          },
          effects: zp.c.scrollIntoView(Bp, {
            y: "center"
          }),
          userEvent: null !== Op && void 0 !== Op && Op.placed ? "select" : void 0
        }), !1 !== (null === Op || void 0 === Op ? void 0 : Op.focused) && pp.focus()
      };
      return (0, Rp.f)("CodeEditorGoToLine", (op => {
        gp.current = op, Zp(pp.current)
      })), (0, Rp.f)("CodeEditorKeepEdits", (() => {
        const Zp = pp.current;
        if (null === Zp || !Zp.dom.isConnected || null === op) return;
        const {
          doc: Tp,
          selection: zp
        } = Zp.state, {
          head: Op
        } = zp.main, Dp = Tp.lineAt(Op), ap = {
          text: (0, yp.l)(Zp.state).length > 0 ? Tp.toString() : null,
          at: performance.now(),
          focused: Zp.hasFocus,
          placed: po(Zp.state)
        };
        gp.current = {
          path: op,
          line: Dp.number,
          column: Op - Dp.from,
          Ol: ap
        }
      })), pp => {
        var Tp;
        const zp = gp.current;
        !1 === (null === zp || void 0 === zp || null === (Tp = zp.Ol) || void 0 === Tp ? void 0 : Tp.focused) && zp.path === op || pp.focus(), Zp(pp)
      }
    }
    var Zo = gp(5225),
      To = gp(1521);

    function zo(pp, op) {
      const {
        t: gp
      } = (0, To.D)();
      (0, Rp.f)("CodeEditorInsertText", (Zp => {
        let {
          text: Tp,
          focus: zp
        } = Zp;
        const Op = pp.current,
          Dp = null !== Op && void 0 !== Op && Op.dom.isConnected ? function(pp, op) {
            if (!po(pp)) return null;
            const {
              from: gp,
              to: Zp
            } = pp.selection.main, Tp = gp + op.length;
            return {
              changes: {
                from: gp,
                to: Zp,
                insert: op
              },
              selection: {
                anchor: Tp
              },
              effects: [Jp.h.scrollIntoView(Tp, {
                y: "center"
              }), tp.of({
                from: gp,
                to: Tp
              })],
              userEvent: "input"
            }
          }(Op.state, Tp) : null;
        null !== Op && null !== Dp ? (Op.dispatch(Dp), zp && Op.focus(), setTimeout((() => {
          Op.dom.isConnected && Op.dispatch({
            effects: tp.of(null)
          })
        }), 1500)) : (0, Zo.h)(Tp).then((() => {
          op({
            message: gp("codeEditorWorld:pickCopied", {
              coords: Tp
            }),
            type: "success"
          })
        }), (pp => {
          console.error("Pick could not copy the coordinates", pp), op({
            message: gp("codeEditorWorld:pickPlaceCursor", {
              coords: Tp
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Oo = gp(54638);
    const Do = "#e45649",
      ao = "#383a42",
      Bo = "#696c77",
      Io = "#986801",
      bo = "#e5e5e6",
      jo = "#fafafa",
      qo = "#eaeaeb",
      Co = "#526fff",
      io = Jp.h.theme({
        "&": {
          color: ao,
          backgroundColor: jo
        },
        ".cm-content": {
          caretColor: Co
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Co
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: ao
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
          backgroundColor: jo,
          color: Bo,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: bo
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: qo
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: qo,
          borderBottomColor: qo
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: bo,
            color: ao
          }
        }
      }, {
        dark: !1
      }),
      Uo = cp.c.define([{
        tag: Oo.i.keyword,
        color: "#a626a4"
      }, {
        tag: [Oo.i.name, Oo.i.deleted, Oo.i.character, Oo.i.propertyName, Oo.i.macroName],
        color: Do
      }, {
        tag: [Oo.i.function(Oo.i.variableName), Oo.i.labelName],
        color: "#4078f2"
      }, {
        tag: [Oo.i.color, Oo.i.constant(Oo.i.name), Oo.i.standard(Oo.i.name)],
        color: Io
      }, {
        tag: [Oo.i.definition(Oo.i.name), Oo.i.separator],
        color: ao
      }, {
        tag: [Oo.i.typeName, Oo.i.className, Oo.i.number, Oo.i.changed, Oo.i.annotation, Oo.i.modifier, Oo.i.self, Oo.i.namespace],
        color: "#c18401"
      }, {
        tag: [Oo.i.operator, Oo.i.operatorKeyword, Oo.i.url, Oo.i.escape, Oo.i.regexp, Oo.i.link, Oo.i.special(Oo.i.string)],
        color: "#0184bc"
      }, {
        tag: [Oo.i.meta, Oo.i.comment],
        color: Bo
      }, {
        tag: Oo.i.strong,
        fontWeight: "bold"
      }, {
        tag: Oo.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Oo.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Oo.i.link,
        color: Bo,
        textDecoration: "underline"
      }, {
        tag: Oo.i.heading,
        fontWeight: "bold",
        color: Do
      }, {
        tag: [Oo.i.atom, Oo.i.bool, Oo.i.special(Oo.i.variableName)],
        color: Io
      }, {
        tag: [Oo.i.processingInstruction, Oo.i.string, Oo.i.inserted],
        color: "#50a14f"
      }, {
        tag: Oo.i.invalid,
        color: "#000000"
      }]),
      ro = [io, (0, cp.kb)(Uo)];
    var Vo = gp(41724),
      vo = gp(54761);
    const So = zp.i.define(),
      Ro = zp.m.define({
        create: () => !1,
        update(pp, op) {
          for (const gp of op.effects) gp.is(So) && (pp = gp.value);
          return pp
        }
      }),
      Fo = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Ao(pp, op) {
      return [Ro, zp.p.fromClass(class {
        constructor(pp) {
          this.view = pp, this.onDown = pp => {
            const op = pp.target instanceof Element && null !== pp.target.closest(".cm-tooltip");
            0 !== pp.button || op || this.view.state.field(Ro) || this.view.dispatch({
              effects: So.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ro) && this.view.dispatch({
              effects: So.of(!1)
            })
          }, pp.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), zp.v.compute(["selection", Ro], (gp => function(pp, op, gp) {
        const Zp = pp.selection.main;
        return Zp.empty || pp.field(Ro) || pp.sliceDoc(Zp.from, Zp.to).trim().length < 2 ? null : {
          pos: Zp.from,
          above: !0,
          create: pp => {
            const Zp = document.createElement("div");
            Zp.className = "CodeSelectionActions", Zp.setAttribute("role", "toolbar"), Zp.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Tp,
                label: zp
              }
              of Fo) {
              if (!gp && "explain" !== Tp) continue;
              const Op = document.createElement("button");
              Op.type = "button", Op.textContent = zp, "change" !== Tp && (Op.title = vo.b, Op.dataset.asksAi = "true"), Op.addEventListener("mousedown", (pp => {
                pp.preventDefault()
              })), Op.addEventListener("click", (() => {
                const gp = pp.state.selection.main;
                if (gp.empty) return;
                const Zp = {
                  action: Tp,
                  path: op,
                  fromLine: pp.state.doc.lineAt(gp.from).number,
                  toLine: pp.state.doc.lineAt(gp.to > gp.from && pp.state.doc.lineAt(gp.to).from === gp.to ? gp.to - 1 : gp.to).number,
                  text: pp.state.sliceDoc(gp.from, gp.to)
                };
                Mp.e.Zl("WorldCodeAiSelection", Zp), pp.dispatch({
                  selection: {
                    anchor: gp.to
                  }
                })
              })), Zp.appendChild(Op)
            }
            return {
              dom: Zp
            }
          }
        }
      }(gp, pp, op)))]
    }

    function yo(pp, op, gp) {
      const Zp = gp || "\n",
        Tp = pp.getSourceFile(op);
      (null === Tp || void 0 === Tp ? void 0 : Tp.text) !== Zp && (Tp && pp.deleteFile(op), pp.createFile(op, Zp))
    }
    const so = new WeakMap;

    function Jo(pp, op) {
      let gp;
      const Zp = new Map;
      return Tp => {
        var zp, Op, Dp;
        null === (zp = gp) || void 0 === zp || zp.disconnect(), gp = new ko;
        const ap = gp.whenVisible,
          Bp = pp.languageService.getCompletionsAtPosition(op, Tp.pos, {}),
          Ip = pp.getSourceFile(op);
        if (!Bp) return {
          from: Tp.pos,
          options: []
        };
        let lp = null !== (Op = null === (Dp = Bp.optionalReplacementSpan) || void 0 === Dp ? void 0 : Dp.start) && void 0 !== Op ? Op : Tp.pos;
        if (!Bp.optionalReplacementSpan) {
          const pp = Tp.state.doc.sliceString(0, Tp.pos);
          for (; lp > 0 && /[\w$]/.test(pp[lp - 1]);) lp--
        }
        const bp = Bp.entries.filter((pp => pp.kind !== Cp().ScriptElementKind.warning));
        return {
          from: lp,
          options: bp.map((gp => {
            var zp, Op, Dp, Bp;
            const bp = null !== (zp = null === (Op = gp.replacementSpan) || void 0 === Op ? void 0 : Op.start) && void 0 !== zp ? zp : lp,
              jp = gp.replacementSpan ? gp.replacementSpan.start + gp.replacementSpan.length : Tp.pos,
              qp = null !== (Dp = gp.insertText) && void 0 !== Dp ? Dp : gp.name;
            let ip;
            const Up = () => (ip || pp.getSourceFile(op) !== Ip || (ip = pp.languageService.getCompletionEntryDetails(op, Tp.pos, gp.name, {}, gp.source, {}, gp.data)), ip),
              rp = {
                label: gp.name,
                info: () => {
                  var pp;
                  const op = Cp().displayPartsToString(null === (pp = Up()) || void 0 === pp ? void 0 : pp.documentation);
                  return op ? document.createTextNode(op) : null
                },
                apply: pp => {
                  pp.dispatch({
                    changes: {
                      from: bp,
                      to: jp,
                      insert: qp
                    },
                    selection: {
                      anchor: bp + qp.length
                    }
                  })
                }
              };
            return so.set(rp, {
              details: Up,
              whenVisible: ap,
              knownType: Zp,
              typeKey: `${gp.name}\0${null!==(Bp=gp.source)&&void 0!==Bp?Bp:""}`
            }), rp
          }))
        }
      }
    }
    const Lo = {
      position: 80,
      render(pp) {
        const op = so.get(pp);
        if (!op) return null;
        const gp = document.createElement("span");
        return gp.className = "cm-completionDetail", gp.textContent = op.knownType.get(op.typeKey) || "\xa0", op.whenVisible(gp, (() => {
          const pp = op.details();
          if (pp) {
            const Zp = Cp().displayPartsToString(pp.displayParts);
            op.knownType.set(op.typeKey, Zp), gp.textContent = Zp || "\xa0"
          }
        })), gp
      }
    };
    class ko {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((pp => {
          for (const Zp of pp) {
            var op, gp;
            if (Zp.isIntersecting) null === (op = this.observer) || void 0 === op || op.unobserve(Zp.target), null === (gp = this.callbacks.get(Zp.target)) || void 0 === gp || gp()
          }
        })), this.whenVisible = (pp, op) => {
          this.observer ? (this.callbacks.set(pp, op), this.observer.observe(pp)) : op()
        }
      }
      disconnect() {
        var pp;
        null === (pp = this.observer) || void 0 === pp || pp.disconnect()
      }
    }
    var Mo = gp(1620);
    const no = new Set(["(", "{", "[", "<"]),
      Xo = new Set([")", "}", "]", ">"]),
      mo = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Wo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function gp(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = [];
        for (const Tp of pp) {
          let pp;
          pp = "punctuation" === Tp.kind ? mo.text : "parameterName" === Tp.kind ? mo.parameterName : op, Zp.push({
            str: Tp.text,
            style: {
              color: pp,
              opacity: gp ? .5 : void 0
            }
          })
        }
        return Zp
      }
      const Zp = [];
      if (Zp.push(...gp(pp.prefixDisplayParts, mo.text)), pp.parameters.length > 0) {
        Zp.push("\n");
        for (let Tp = 0; Tp < pp.parameters.length; Tp++) {
          const zp = pp.parameters[Tp];
          Zp.push("\t"), Zp.push(...gp(zp.displayParts, mo.parameter, null !== op && Tp !== op)), Zp.push("\n")
        }
      }
      return Zp.push(...gp(pp.suffixDisplayParts, mo.suffix)), pp.documentation && (Zp.push("\n\n"), Zp.push(...gp(pp.documentation, mo.docs))), Zp
    }
    var co = function(pp) {
      return pp[pp.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", pp[pp.DuplicateIdentifier = 2300] = "DuplicateIdentifier", pp
    }(co || {});
    const Go = new Set([co.DuplicateIdentifier]),
      wo = new Set([co.VariableDefinedElsewhere]),
      Po = new Set([]),
      Ho = "/index.js";

    function uo(pp) {
      return "/" + pp
    }

    function Yo(pp) {
      return !!pp && ((0, vp.o)(pp) || (0, vp.k)(pp))
    }

    function xo(pp, op, gp) {
      return () => {
        let Zp = [...op.languageService.getSemanticDiagnostics(gp), ...op.languageService.getSyntacticDiagnostics(gp)];
        return Zp = Zp.filter((pp => !(0, Fp.G)(pp.start) && !(0, Fp.G)(pp.length) && !Go.has(pp.code))), pp || (Zp = Zp.filter((pp => !wo.has(pp.code)))), Zp.map((pp => ({
          from: pp.start,
          to: pp.start + pp.length,
          message: "string" === typeof pp.messageText ? pp.messageText : pp.messageText.messageText,
          severity: Po.has(pp.code) ? "warning" : "error"
        })))
      }
    }

    function Qo(pp) {
      return op => {
        const gp = document.createElement("div");
        gp.className = "CodeEditorTooltip";
        let Zp = !1;
        return queueMicrotask((() => {
          Zp || (Dp.render((0, Mo.jsx)(bp.d, {
            text: pp
          }), gp), op.requestMeasure())
        })), {
          dom: gp,
          destroy() {
            Zp = !0, queueMicrotask((() => {
              Dp.unmountComponentAtNode(gp)
            }))
          }
        }
      }
    }

    function Eo(pp, op, gp) {
      return Zp => {
        var Tp;
        if (!op) return [];
        const zp = null === (Tp = Zp.selection.tl[0]) || void 0 === Tp ? void 0 : Tp.head;
        if (void 0 === zp) return [];
        const Op = pp.languageService.getSignatureHelpItems(gp, zp, {});
        if (!Op || !Op.items.length) return [];
        const Dp = Op.applicableSpan.start - Op.items[0].prefixDisplayParts.map((pp => pp.text)).join("").length,
          ap = Op.applicableSpan.start,
          Bp = Zp.doc.lineAt(zp),
          Ip = Bp.from,
          lp = Math.min(Bp.to, zp);
        let bp, jp;
        return Dp < Ip ? (bp = Ip, jp = lp) : (bp = Dp, jp = ap), [{
          pos: bp,
          end: jp,
          above: !1,
          create: Qo(Wo(Op.items[0], Op.argumentIndex))
        }]
      }
    }

    function ho(pp, op) {
      return (gp, Zp, Tp) => {
        const zp = pp.languageService.getQuickInfoAtPosition(op, Zp);
        if (!zp) return [];
        const Op = zp.textSpan.start,
          Dp = zp.textSpan.start + zp.textSpan.length;
        if (Zp < Op || Zp >= Dp) return [];
        if (zp.kind === Cp().ScriptElementKind.memberFunctionElement || zp.kind === Cp().ScriptElementKind.variableElement && "declare" === zp.kindModifiers) {
          const pp = zp.displayParts.findIndex((pp => "space" === pp.kind)); - 1 !== pp && (zp.displayParts = zp.displayParts.slice(pp));
          const op = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            gp = zp.displayParts.findIndex((pp => "punctuation" === pp.kind && "(" === pp.text)); - 1 !== gp && (op.prefixDisplayParts = zp.displayParts.slice(0, gp + 1), zp.displayParts = zp.displayParts.slice(gp + 1));
          const Zp = zp.displayParts.findLastIndex((pp => "punctuation" === pp.kind && ")" === pp.text)); - 1 !== Zp && (op.suffixDisplayParts = zp.displayParts.slice(Zp), zp.displayParts = zp.displayParts.slice(0, Zp));
          let Tp = 0,
            ap = [];
          for (const Op of zp.displayParts)
            if (no.has(Op.text) ? Tp++ : Xo.has(Op.text) && Tp--, "lineBreak" !== Op.kind) {
              if ("space" === Op.kind) {
                if (0 === ap.length) continue;
                ap.push({
                  kind: "space",
                  text: " "
                })
              } else ap.push(Op);
              0 === Tp && "," === Op.text && (op.parameters.push({
                displayParts: ap
              }), ap = [])
            } return ap.length > 0 && op.parameters.push({
            displayParts: ap
          }), op.documentation = zp.documentation, [{
            pos: Op,
            end: Dp,
            above: !0,
            create: Qo(Wo(op))
          }]
        }
        const ap = [];
        for (const pp of zp.displayParts) ap.push({
          str: pp.text,
          style: {
            color: mo.text
          }
        });
        if (zp.documentation) {
          ap.push("\n\n");
          for (const pp of zp.documentation) ap.push({
            str: pp.text,
            style: {
              color: mo.docs
            }
          })
        }
        return [{
          pos: Op,
          end: Dp,
          above: !0,
          create: Qo(ap)
        }]
      }
    }
    const to = {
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
      semicolons: Cp().SemicolonPreference.Insert
    };
    const eo = zp.i.define(),
      fo = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Ko(pp) {
      let {
        isLobbyCode: op,
        code: gp,
        onChange: Dp,
        canEditCode: bp,
        setTemporaryMessage: qp,
        onEscape: Fp,
        showTooltips: Qp,
        lightMode: Ep,
        collabState: tp,
        onRemoteDocChange: ep,
        files: fp,
        activePath: Kp,
        pluginName: po,
        pluginFile: oo,
        pluginSource: Zo,
        setActiveDocReplacer: To,
        showAiHints: Oo,
        canAiChangeCode: Do = bp
      } = pp;
      const [ao, Bo] = (0, Op.useState)(null), Io = null === tp || void 0 === tp ? void 0 : tp.version, bo = null === tp || void 0 === tp ? void 0 : tp.clientID, jo = (0, Op.useRef)({
        isLobbyCode: op,
        files: fp,
        code: gp,
        activePath: Kp
      }), qo = (0, Op.useRef)(ep);
      qo.current = ep;
      const Co = (0, Op.useRef)(null),
        io = (0, Op.useRef)(tp);
      io.current = tp;
      const Uo = (0, Op.useRef)(null),
        vo = (0, Op.useRef)(null),
        So = (0, Op.useRef)(null),
        Ro = (0, Op.useRef)(Fp);
      Ro.current = Fp;
      const Fo = (0, Op.useRef)(gp);
      Fo.current = gp;
      const so = (0, Op.useRef)(Zo);
      so.current = Zo;
      const ko = function(pp, op, gp, Zp) {
        return gp ? `/plugin-preview/${gp}/${null!==Zp&&void 0!==Zp?Zp:"index.ts"}` : pp ? uo(null !== op && void 0 !== op ? op : Vp.f) : Ho
      }(op, Kp, po, oo);
      (0, Op.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: pp,
            files: op,
            code: gp,
            activePath: Zp
          } = jo.current, Tp = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Cp().ModuleKind.ESNext,
            moduleResolution: Cp().ModuleResolutionKind.Bundler,
            target: Cp().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(dp.c).map((pp => [pp.specifier, [pp.typesVfsPath]])))
            }
          }, zp = new Map, Op = [];
          if (pp) {
            const pp = null !== op && void 0 !== op ? op : {
              [Vp.f]: gp || "\n"
            };
            for (const [op, gp] of Object.entries(pp)) {
              const pp = uo(op);
              zp.set(pp, gp || "\n"), Op.push(pp)
            }
            const Tp = uo(null !== Zp && void 0 !== Zp ? Zp : Vp.f);
            zp.has(Tp) ? zp.set(Tp, gp || "\n") : (zp.set(Tp, gp || "\n"), Op.push(Tp)), zp.set("/node_modules/@bloxd/index.d.ts", Ip.default), Op.push("/node_modules/@bloxd/index.d.ts");
            for (const op of Object.values(dp.c)) {
              zp.set(op.typesVfsPath, op.types), Op.push(op.typesVfsPath);
              for (const [pp, gp] of Object.entries(op.files)) {
                const Zp = `/plugin-preview/${op.name}/${pp}`;
                zp.set(Zp, gp || "\n"), Op.push(Zp)
              }
            }
          } else zp.set(Ho, gp || "\n"), Op.push(Ho);
          zp.set("/globals.d.ts", pp ? Bp.b : ap.d), zp.set("/lib.d.ts", lp.d), Op.push("/globals.d.ts", "/lib.d.ts");
          const Dp = jp.e(zp),
            bp = jp.h(Dp, Op, Cp(), Tp);
          Bo({
            Sl: bp,
            fsMap: zp
          })
        }()
      }), []), (0, Op.useEffect)((() => {
        var pp, Zp;
        if (!ao || !op) return;
        const {
          Sl: Tp,
          fsMap: zp
        } = ao;
        if (function(pp, op, gp) {
            const Zp = new Set;
            for (const [Tp, zp] of Object.entries(gp)) {
              const gp = uo(Tp);
              Zp.add(gp);
              const Op = zp || "\n";
              op.get(gp) !== Op && (op.set(gp, Op), yo(pp, gp, Op))
            }
            for (const Tp of [...op.keys()]) "/globals.d.ts" === Tp || "/lib.d.ts" === Tp || Tp.startsWith("/node_modules/") || Tp.startsWith("/plugin-preview/") || Zp.has(Tp) || (op.delete(Tp), pp.getSourceFile(Tp) && pp.deleteFile(Tp))
          }(Tp, zp, null !== fp && void 0 !== fp ? fp : {
            [Vp.f]: gp || "\n"
          }), po) return void yo(Tp, ko, Zo || "\n");
        const Op = null !== (pp = null === (Zp = Co.current) || void 0 === Zp ? void 0 : Zp.state.doc.toString()) && void 0 !== pp ? pp : gp;
        yo(Tp, ko, Op || "\n")
      }), [fp, Kp, ao, po, Zo, ko, gp, op]), (0, Op.useEffect)((() => {
        if (!ao) return;
        const {
          Sl: pp
        } = ao;
        yo(pp, ko, (po ? Zo : gp) || "\n")
      }), [gp, po, Zo, ko, ao]), (0, Op.useEffect)((() => () => {
        vo.current && (vo.current(), vo.current = null)
      }), []), (0, Op.useEffect)((() => (To(((pp, op) => {
        if (po) return !1;
        const gp = Co.current,
          Zp = io.current,
          Tp = Zp ? (0, vp.y)(Zp.docKey) : null;
        if (!gp || !Zp || Uo.current !== Zp.clientID || pp !== Tp) return !1;
        const zp = gp.state.doc.toString();
        return zp !== op && gp.dispatch({
          changes: {
            from: 0,
            to: zp.length,
            insert: op
          }
        }), !0
      })), () => {
        Co.current = null, Uo.current = null, To(null)
      })), [To, po]);
      const no = op ? po ? null : null !== Kp && void 0 !== Kp ? Kp : Vp.f : Vo.d,
        Xo = go(Co, no);
      zo(Co, qp), (0, Rp.f)("FormatCode", (() => {
        if (!ao || !Co.current || po) return;
        const {
          Sl: pp,
          fsMap: gp
        } = ao, Zp = pp.getSourceFile(ko).getFullText();
        let Tp = 0;
        if (op && fp)
          for (const [op, Dp] of Object.entries(fp)) op !== (null !== Kp && void 0 !== Kp ? Kp : Vp.f) && (Tp += Dp.length);
        const zp = function(pp, op, gp, Zp, Tp) {
          const zp = pp.languageService.getFormattingEditsForDocument(Zp, to);
          if (!zp.length) return Ap.b.error("Code is already formatted.");
          zp.sort(((pp, op) => op.span.start - pp.span.start));
          let Op = pp.getSourceFile(Zp).getFullText();
          for (const Dp of zp) Op = Op.slice(0, Dp.span.start) + Dp.MD + Op.slice(Dp.span.start + Dp.span.length);
          return Op !== (gp ? (0, Sp.h)(Op, Tp) : (0, Sp.f)(Op)) ? Ap.b.error("Formatting the code will go beyond the character limit.") : Ap.b.value(Op)
        }(pp, 0, op, ko, Tp);
        if (zp.isError()) return void qp({
          message: zp.asError().message,
          type: "warning"
        });
        const Op = zp.getValue();
        Op && (Co.current.dispatch({
          changes: {
            from: 0,
            to: Zp.length,
            insert: Op
          },
          selection: {
            anchor: Op.length
          }
        }), yo(pp, ko, Op), Dp(Op))
      }));
      const mo = (0, Op.useMemo)((() => {
        if (!ao) return [];
        const {
          Sl: pp,
          fsMap: gp
        } = ao;
        ! function(pp, op, gp, Zp) {
          if (pp.getSourceFile(gp)) return;
          const Tp = Zp || "\n";
          op.set(gp, Tp), pp.createFile(gp, Tp)
        }(pp, gp, ko, (po ? so.current : Fo.current) || "\n");
        const Op = op && Yo(po ? null !== oo && void 0 !== oo ? oo : "index.ts" : Kp),
          Dp = [(0, Tp.d)({
            jsx: !1,
            typescript: Op
          }), zp.e.highest(zp.c.domEventHandlers({
            keydown: pp => (pp.stopPropagation(), !1)
          })), zp.e.lowest(zp.c.domEventHandlers({
            keydown: pp => "Escape" === pp.key && (Ro.current(), !0)
          })), (0, Zp.d)({
            override: [Jo(pp, ko)],
            addToOptions: [Lo]
          }), Jp.o.fromClass(class {
            constructor(pp) {
              this.view = pp, this.timeout = null, this.scheduleParse()
            }
            update(pp) {
              (pp.docChanged || pp.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const pp = this.view.viewport.to;
                (0, cp.mb)(this.view.state, pp) || (0, cp.O)(this.view, pp, Gp) || this.scheduleParse()
              }), wp))
            }
          }), ...Np, zp.c.lineWrapping, zp.m.define({
            create: Eo(pp, Qp, ko),
            update(op, gp) {
              const Zp = gp.effects.some((pp => pp.is(eo)));
              return gp.docChanged || gp.selection || Zp ? (yo(pp, ko, gp.state.doc.toString()), Eo(pp, Qp, ko)(gp.state)) : op
            },
            provide: pp => zp.v.computeN([pp], (op => op.field(pp)))
          }), (0, zp.t)(ho(pp, ko)), (0, Up.f)(xo(op, pp, ko)), zp.p.fromClass(class {
            constructor(pp) {
              this.view = pp, this.searchPanel = null
            }
            update(pp) {
              const op = pp.view.dom.querySelector(".cm-search");
              if (op !== this.searchPanel) {
                if (this.searchPanel = op, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (pp => {
                  "Escape" === pp.key && (0, ip.e)(this.view), pp.stopPropagation()
                }))
              }
            }
          })];
        Oo && !po && Dp.push(Ao(op ? null !== Kp && void 0 !== Kp ? Kp : Vp.f : Vo.d, Do));
        const ap = io.current;
        if (ap && !po) {
          Dp.push(... function(pp, op, gp, Zp, Tp) {
            let zp = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Op = (0, vp.y)(gp),
              Dp = Jp.o.fromClass(class {
                constructor(pp) {
                  this.view = pp, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Mp.e.subscribe("codeCollab", (pp => {
                    pp.docKey === Op && pp.type === vp.f.Updates && (pp.updates ? this.applyUpdates(pp.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(pp) {
                  const op = JSON.parse(pp).map((pp => ({
                    clientID: pp.clientID,
                    changes: sp.ChangeSet.fromJSON(pp.changes)
                  })));
                  op.length > 0 && (this.view.dispatch((0, yp.k)(this.view.state, op)), Tp && Tp(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(pp) {
                  zp && (pp.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const pp = (0, yp.l)(this.view.state);
                  if (this.pushing || !pp.length) return;
                  const op = Date.now() - this.lastPushTime;
                  if (op < Wp) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Wp - op)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Xp);
                  const gp = (0, yp.h)(this.view.state),
                    Tp = pp.map((pp => ({
                      clientID: pp.clientID,
                      changes: pp.changes.toJSON()
                    }))),
                    zp = JSON.stringify(Tp);
                  zp.length <= vp.g ? Lp.gameBridge.send("sendCodeCollab", {
                    dz: vp.c.Push,
                    Vz: Op,
                    vz: gp,
                    Fz: zp
                  }) : (0, np.postJsonWithMetricsCookiesAndJsonResponse)(`${Zp.gsUrl}/code/collab-push`, kp.j["collab-push"].toBuffer({
                    gameNameWithVariation: Zp.gameNameWithVariation,
                    lobbyName: Zp.lobbyName,
                    docKey: Op,
                    version: gp,
                    updates: zp
                  }), {
                    retries: 0
                  }).catch((pp => {
                    console.error("[CodeCollab] HTTP push failed", pp)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const pp = (0, yp.h)(this.view.state);
                  (0, np.postJsonWithMetricsCookiesAndJsonResponse)(`${Zp.gsUrl}/code/collab-pull`, kp.j["collab-pull"].toBuffer({
                    gameNameWithVariation: Zp.gameNameWithVariation,
                    lobbyName: Zp.lobbyName,
                    docKey: Op,
                    fromVersion: pp
                  }), {
                    retries: 1
                  }).then((pp => {
                    this.destroyed || (pp.fullDoc ? Mp.e.Zl("codeCollabRejoin", {
                      docKey: Op,
                      doc: pp.fullDoc,
                      version: pp.version
                    }) : this.applyUpdates(pp.updates))
                  })).catch((pp => {
                    console.error("[CodeCollab] Pull failed", pp)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const pp = Date.now();
                  if (pp - this.lastCursorSent < mp) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), mp)));
                  this.lastCursorSent = pp;
                  const op = this.view.state.selection.main;
                  Lp.gameBridge.send("sendCodeCollab", {
                    dz: vp.c.Cursor,
                    Vz: Op,
                    Jz: op.anchor,
                    Lz: op.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Mp.e.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, yp.e)({
              startVersion: pp,
              clientID: op
            }), Dp]
          }(Io, bo, ap.docKey, ap.httpConfig, (pp => {
            var op;
            null === (op = qo.current) || void 0 === op || op.call(qo, pp)
          }), bp));
          const pp = function(pp, op) {
            const gp = (0, vp.y)(pp);
            return {
              extensions: [hp],
              connect(pp) {
                if (op) {
                  const gp = op.map((pp => Hp.of({
                    playerId: pp.playerId,
                    playerName: pp.playerName,
                    colour: pp.colour,
                    anchor: pp.anchor,
                    head: pp.head,
                    lastMoved: Date.now()
                  })));
                  gp.length > 0 && pp.dispatch({
                    effects: gp
                  })
                }
                const Zp = Mp.e.subscribe("codeCollab", (op => {
                    if (op.docKey === gp)
                      if (op.type === vp.f.RemoteCursor) pp.dispatch({
                        effects: Hp.of({
                          playerId: op.playerId,
                          playerName: op.playerName,
                          colour: op.colour,
                          anchor: op.anchor,
                          head: op.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (op.type === vp.f.Presence) {
                      const gp = JSON.parse(op.peers),
                        Zp = new Set(gp.map((pp => pp.playerId))),
                        Tp = pp.state.field(hp),
                        zp = [];
                      for (const [pp] of Tp.cursors) Zp.has(pp) || zp.push(Yp.of(pp));
                      zp.length > 0 && pp.dispatch({
                        effects: zp
                      })
                    }
                  })),
                  Tp = setInterval((() => {
                    pp.dom.isConnected ? pp.dispatch({
                      effects: xp.of(Date.now())
                    }) : clearInterval(Tp)
                  }), Pp);
                return () => {
                  Mp.e.unsubscribe(Zp), clearInterval(Tp)
                }
              }
            }
          }(ap.docKey, ap.existingCursors);
          Dp.push(...pp.extensions), So.current = pp.connect
        } else So.current = null;
        return Dp
      }), [op, ao, Qp, Io, bo, ko, Kp, po, oo, bp, Oo, Do]);
      if (!ao || !tp && !po) return (0, Mo.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Mo.jsx)(rp.d, {})
      });
      const Wo = po ? `plugin-${po}-${null!==oo&&void 0!==oo?oo:"index.ts"}` : tp ? `collab-${tp.clientID}` : `local-${op}`;
      return (0, Mo.jsx)(zp.q, {
        value: po ? null !== Zo && void 0 !== Zo ? Zo : "" : gp,
        onChange: Dp,
        extensions: mo,
        className: "CodeEditorContent",
        theme: Ep ? ro : "dark",
        editable: bp && !po,
        basicSetup: fo,
        onCreateEditor: pp => {
          var op;
          Co.current = pp, Uo.current = null !== (op = null === tp || void 0 === tp ? void 0 : tp.clientID) && void 0 !== op ? op : null, Xo(pp), vo.current && vo.current(), So.current && (vo.current = So.current(pp))
        }
      }, Wo)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);