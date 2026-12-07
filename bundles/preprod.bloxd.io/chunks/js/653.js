export const id = 653;
export const ids = [653];
export const modules = {
  56769: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => ZL
    });
    var Yb = Qb(56775),
      Vb = Qb(56819),
      Hb = Qb(56823),
      Sb = Qb(73),
      rb = Qb(90),
      fb = Qb(56840),
      mb = Qb(56844),
      Ab = Qb(6786),
      Fb = Qb(56847),
      wb = Qb(2367),
      Xb = Qb(56849),
      Gb = Qb(56862),
      Tb = Qb.n(Gb),
      kb = Qb(56829),
      ib = Qb(56836),
      ab = Qb(1821),
      lb = Qb(40355),
      Nb = Qb(773),
      sb = Qb(3808),
      xb = Qb(39284),
      zb = Qb(1804),
      Pb = Qb(745),
      gb = Qb(1513),
      Jb = Qb(56922),
      eb = Qb(56777),
      Kb = Qb(56779),
      pb = Qb(2415),
      Mb = Qb(3067),
      ob = Qb(30),
      jb = Qb(1403);
    const Ib = 1e4,
      Eb = 250,
      Ob = 250;
    var Bb = Qb(56802);
    const hb = 50,
      tb = 100;
    const Cb = 2e3,
      qb = eb.G.define(),
      ub = eb.G.define(),
      cb = eb.G.define();
    class yb extends Kb.m {
      constructor(bb, Lb, Qb) {
        super(), this.colour = bb, this.playerName = Lb, this.showName = Qb
      }
      toDOM() {
        const bb = document.createElement("span");
        bb.className = "cm-remote-cursor-wrapper", bb.style.borderLeftColor = this.colour;
        const Lb = document.createElement("span");
        if (Lb.className = "cm-remote-cursor", Lb.style.borderLeftColor = this.colour, bb.appendChild(Lb), this.showName) {
          const Lb = document.createElement("span");
          Lb.className = "cm-remote-cursor-name", Lb.style.backgroundColor = this.colour, Lb.textContent = this.playerName, bb.appendChild(Lb)
        }
        return bb
      }
      eq(bb) {
        return this.colour === bb.colour && this.playerName === bb.playerName && this.showName === bb.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Wb(bb, Lb) {
      const Qb = [],
        Yb = [];
      for (const [, Sb] of bb) {
        const bb = Lb - Sb.lastMoved < Cb;
        if (Qb.push({
            pos: Sb.head,
            decoration: Kb.c.widget({
              widget: new yb(Sb.colour, Sb.playerName, bb),
              side: 1
            })
          }), Sb.anchor !== Sb.head) {
          const bb = Math.min(Sb.anchor, Sb.head),
            Lb = Math.max(Sb.anchor, Sb.head);
          Yb.push({
            from: bb,
            to: Lb,
            decoration: Kb.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Sb.colour}33`
              }
            })
          })
        }
      }
      const Vb = new eb.u,
        Hb = [];
      for (const Sb of Qb) Hb.push({
        bias: 1,
        deco: Sb.decoration,
        from: Sb.pos,
        to: Sb.pos
      });
      for (const Sb of Yb) Hb.push({
        bias: 0,
        deco: Sb.decoration,
        from: Sb.from,
        to: Sb.to
      });
      Hb.sort(((bb, Lb) => bb.from - Lb.from || bb.deco.startSide - Lb.deco.startSide || bb.bias - Lb.bias));
      for (const Sb of Hb) Vb.add(Sb.from, Sb.to, Sb.deco);
      return Vb.finish()
    }
    const Db = eb.K.define({
      create: () => ({
        cursors: new Map,
        nQ: Kb.c.none
      }),
      update(bb, Lb) {
        let Qb = bb.cursors,
          Yb = !1;
        if (Lb.docChanged) {
          const bb = new Map;
          for (const [Yb, Vb] of Qb) bb.set(Yb, {
            ...Vb,
            anchor: Lb.changes.mapPos(Vb.anchor, 1),
            head: Lb.changes.mapPos(Vb.head, 1)
          });
          Qb = bb, Yb = !0
        }
        for (const Vb of Lb.effects)
          if (Vb.is(qb)) {
            if (!Number.isInteger(Vb.value.anchor) || !Number.isInteger(Vb.value.head)) {
              console.warn(`Code Editor: ignored player ${Vb.value.playerId}'s cursor at ${Vb.value.anchor}-${Vb.value.head}`);
              continue
            }
            const Hb = Lb.state.doc.length,
              Sb = {
                ...Vb.value,
                anchor: Math.min(Vb.value.anchor, Hb),
                head: Math.min(Vb.value.head, Hb)
              };
            Qb === bb.cursors && (Qb = new Map(Qb)), Qb.set(Sb.playerId, Sb), Yb = !0
          } else Vb.is(ub) ? Qb.has(Vb.value) && (Qb === bb.cursors && (Qb = new Map(Qb)), Qb.delete(Vb.value), Yb = !0) : Vb.is(cb) && (Yb = !0);
        return Yb ? {
          cursors: Qb,
          nQ: Wb(Qb, Date.now())
        } : bb
      },
      provide: bb => Kb.g.nQ.from(bb, (bb => bb.nQ))
    });
    const Ub = eb.G.define(),
      Zb = Kb.c.mark({
        class: "CodeInsertFlash"
      }),
      nb = eb.K.define({
        create: () => Kb.c.none,
        update(bb, Lb) {
          let Qb = bb.map(Lb.changes);
          for (const Yb of Lb.effects) Yb.is(Ub) && (Qb = Yb.value ? Kb.c.set(Zb.range(Yb.value.from, Yb.value.to)) : Kb.c.none);
          return Qb
        },
        provide: bb => Kb.g.nQ.from(bb)
      }),
      vb = eb.K.define({
        create: () => !1,
        update: (bb, Lb) => bb || void 0 !== Lb.annotation(eb.O.userEvent) && !Lb.annotation(eb.O.remote)
      }),
      Rb = [nb, vb];

    function db(bb) {
      return bb.field(vb)
    }
    const bL = 3e4;

    function LL(bb, Lb) {
      const Qb = (0, Sb.useRef)(null);
      (0, Sb.useEffect)((() => {
        var bb;
        (null === (bb = Qb.current) || void 0 === bb ? void 0 : bb.path) !== Lb && (Qb.current = null)
      }), [Lb]);
      const Yb = bb => {
        var Yb;
        const Vb = Qb.current;
        if (null === bb || void 0 === bb || !bb.dom.isConnected || !Vb || Vb.path !== Lb) return;
        Qb.current = null;
        const {
          SF: Sb
        } = Vb;
        if (Sb && null !== Sb.text && performance.now() - Sb.at < bL) {
          const Lb = function(bb, Lb) {
            if (bb === Lb) return null;
            const Qb = Math.min(bb.length, Lb.length);
            let Yb = 0;
            for (; Yb < Qb && bb[Yb] === Lb[Yb];) Yb++;
            let Vb = 0;
            for (; Vb < Qb - Yb && bb[bb.length - 1 - Vb] === Lb[Lb.length - 1 - Vb];) Vb++;
            return {
              from: Yb,
              to: bb.length - Vb,
              insert: Lb.slice(Yb, Lb.length - Vb)
            }
          }(bb.state.doc.toString(), Sb.text);
          null !== Lb && bb.dispatch({
            changes: Lb,
            userEvent: Sb.placed ? "input" : void 0
          })
        }
        const {
          doc: rb
        } = bb.state, fb = rb.line(Math.min(Math.max(Vb.line, 1), rb.lines)), mb = fb.from + Math.min(null !== (Yb = Vb.column) && void 0 !== Yb ? Yb : 0, fb.length);
        bb.dispatch({
          selection: {
            anchor: mb
          },
          effects: Hb.b.scrollIntoView(mb, {
            y: "center"
          }),
          userEvent: null !== Sb && void 0 !== Sb && Sb.placed ? "select" : void 0
        }), !1 !== (null === Sb || void 0 === Sb ? void 0 : Sb.focused) && bb.focus()
      };
      return (0, zb.d)("CodeEditorGoToLine", (Lb => {
        Qb.current = Lb, Yb(bb.current)
      })), (0, zb.d)("CodeEditorKeepEdits", (() => {
        const Yb = bb.current;
        if (null === Yb || !Yb.dom.isConnected || null === Lb) return;
        const {
          doc: Vb,
          selection: Hb
        } = Yb.state, {
          head: Sb
        } = Hb.main, rb = Vb.lineAt(Sb), fb = {
          text: (0, Jb.j)(Yb.state).length > 0 ? Vb.toString() : null,
          at: performance.now(),
          focused: Yb.hasFocus,
          placed: db(Yb.state)
        };
        Qb.current = {
          path: Lb,
          line: rb.number,
          column: Sb - rb.from,
          SF: fb
        }
      })), bb => {
        var Vb;
        const Hb = Qb.current;
        !1 === (null === Hb || void 0 === Hb || null === (Vb = Hb.SF) || void 0 === Vb ? void 0 : Vb.focused) && Hb.path === Lb || bb.focus(), Yb(bb)
      }
    }
    var QL = Qb(5872),
      YL = Qb(1477);

    function VL(bb, Lb) {
      const {
        t: Qb
      } = (0, YL.F)();
      (0, zb.d)("CodeEditorInsertText", (Yb => {
        let {
          text: Vb,
          focus: Hb
        } = Yb;
        const Sb = bb.current,
          rb = null !== Sb && void 0 !== Sb && Sb.dom.isConnected ? function(bb, Lb) {
            if (!db(bb)) return null;
            const {
              from: Qb,
              to: Yb
            } = bb.selection.main, Vb = Qb + Lb.length;
            return {
              changes: {
                from: Qb,
                to: Yb,
                insert: Lb
              },
              selection: {
                anchor: Vb
              },
              effects: [Kb.g.scrollIntoView(Vb, {
                y: "center"
              }), Ub.of({
                from: Qb,
                to: Vb
              })],
              userEvent: "input"
            }
          }(Sb.state, Vb) : null;
        null !== Sb && null !== rb ? (Sb.dispatch(rb), Hb && Sb.focus(), setTimeout((() => {
          Sb.dom.isConnected && Sb.dispatch({
            effects: Ub.of(null)
          })
        }), 1500)) : (0, QL.c)(Vb).then((() => {
          Lb({
            message: Qb("codeEditorWorld:pickCopied", {
              coords: Vb
            }),
            type: "success"
          })
        }), (bb => {
          console.error("Pick could not copy the coordinates", bb), Lb({
            message: Qb("codeEditorWorld:pickPlaceCursor", {
              coords: Vb
            }),
            type: "warning"
          })
        }))
      }))
    }
    var HL = Qb(56811);
    const SL = "#e45649",
      rL = "#383a42",
      fL = "#696c77",
      mL = "#986801",
      AL = "#e5e5e6",
      FL = "#fafafa",
      wL = "#eaeaeb",
      XL = "#526fff",
      GL = Kb.g.theme({
        "&": {
          color: rL,
          backgroundColor: FL
        },
        ".cm-content": {
          caretColor: XL
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: XL
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: rL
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
          backgroundColor: FL,
          color: fL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: AL
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: wL
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: wL,
          borderBottomColor: wL
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: AL,
            color: rL
          }
        }
      }, {
        dark: !1
      }),
      TL = Bb.c.define([{
        tag: HL.i.keyword,
        color: "#a626a4"
      }, {
        tag: [HL.i.name, HL.i.deleted, HL.i.character, HL.i.propertyName, HL.i.macroName],
        color: SL
      }, {
        tag: [HL.i.function(HL.i.variableName), HL.i.labelName],
        color: "#4078f2"
      }, {
        tag: [HL.i.color, HL.i.constant(HL.i.name), HL.i.standard(HL.i.name)],
        color: mL
      }, {
        tag: [HL.i.definition(HL.i.name), HL.i.separator],
        color: rL
      }, {
        tag: [HL.i.typeName, HL.i.className, HL.i.number, HL.i.changed, HL.i.annotation, HL.i.modifier, HL.i.self, HL.i.namespace],
        color: "#c18401"
      }, {
        tag: [HL.i.operator, HL.i.operatorKeyword, HL.i.url, HL.i.escape, HL.i.regexp, HL.i.link, HL.i.special(HL.i.string)],
        color: "#0184bc"
      }, {
        tag: [HL.i.meta, HL.i.comment],
        color: fL
      }, {
        tag: HL.i.strong,
        fontWeight: "bold"
      }, {
        tag: HL.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: HL.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: HL.i.link,
        color: fL,
        textDecoration: "underline"
      }, {
        tag: HL.i.heading,
        fontWeight: "bold",
        color: SL
      }, {
        tag: [HL.i.atom, HL.i.bool, HL.i.special(HL.i.variableName)],
        color: mL
      }, {
        tag: [HL.i.processingInstruction, HL.i.string, HL.i.inserted],
        color: "#50a14f"
      }, {
        tag: HL.i.invalid,
        color: "#000000"
      }]),
      kL = [GL, (0, Bb.W)(TL)];
    var iL = Qb(40441),
      aL = Qb(56931);
    const lL = Hb.g.define(),
      NL = Hb.i.define({
        create: () => !1,
        update(bb, Lb) {
          for (const Qb of Lb.effects) Qb.is(lL) && (bb = Qb.value);
          return bb
        }
      }),
      sL = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function xL(bb, Lb) {
      return [NL, Hb.l.fromClass(class {
        constructor(bb) {
          this.view = bb, this.onDown = bb => {
            const Lb = bb.target instanceof Element && null !== bb.target.closest(".cm-tooltip");
            0 !== bb.button || Lb || this.view.state.field(NL) || this.view.dispatch({
              effects: lL.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(NL) && this.view.dispatch({
              effects: lL.of(!1)
            })
          }, bb.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Hb.s.compute(["selection", NL], (Qb => function(bb, Lb, Qb) {
        const Yb = bb.selection.main;
        return Yb.empty || bb.field(NL) || bb.sliceDoc(Yb.from, Yb.to).trim().length < 2 ? null : {
          pos: Yb.from,
          above: !0,
          create: bb => {
            const Yb = document.createElement("div");
            Yb.className = "CodeSelectionActions", Yb.setAttribute("role", "toolbar"), Yb.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Vb,
                label: Hb
              }
              of sL) {
              if (!Qb && "explain" !== Vb) continue;
              const Sb = document.createElement("button");
              Sb.type = "button", Sb.textContent = Hb, "change" !== Vb && (Sb.title = aL.b, Sb.dataset.asksAi = "true"), Sb.addEventListener("mousedown", (bb => {
                bb.preventDefault()
              })), Sb.addEventListener("click", (() => {
                const Qb = bb.state.selection.main;
                if (Qb.empty) return;
                const Yb = {
                  action: Vb,
                  path: Lb,
                  fromLine: bb.state.doc.lineAt(Qb.from).number,
                  toLine: bb.state.doc.lineAt(Qb.to > Qb.from && bb.state.doc.lineAt(Qb.to).from === Qb.to ? Qb.to - 1 : Qb.to).number,
                  text: bb.state.sliceDoc(Qb.from, Qb.to)
                };
                ob.i.YF("WorldCodeAiSelection", Yb), bb.dispatch({
                  selection: {
                    anchor: Qb.to
                  }
                })
              })), Yb.appendChild(Sb)
            }
            return {
              dom: Yb
            }
          }
        }
      }(Qb, bb, Lb)))]
    }

    function zL(bb, Lb, Qb) {
      const Yb = Qb || "\n",
        Vb = bb.getSourceFile(Lb);
      (null === Vb || void 0 === Vb ? void 0 : Vb.text) !== Yb && (Vb && bb.deleteFile(Lb), bb.createFile(Lb, Yb))
    }
    const PL = new WeakMap;

    function gL(bb, Lb) {
      let Qb;
      const Yb = new Map;
      return Vb => {
        var Hb, Sb, rb;
        null === (Hb = Qb) || void 0 === Hb || Hb.disconnect(), Qb = new eL;
        const fb = Qb.whenVisible,
          mb = bb.languageService.getCompletionsAtPosition(Lb, Vb.pos, {}),
          Ab = bb.getSourceFile(Lb);
        if (!mb) return {
          from: Vb.pos,
          options: []
        };
        let Fb = null !== (Sb = null === (rb = mb.optionalReplacementSpan) || void 0 === rb ? void 0 : rb.start) && void 0 !== Sb ? Sb : Vb.pos;
        if (!mb.optionalReplacementSpan) {
          const bb = Vb.state.doc.sliceString(0, Vb.pos);
          for (; Fb > 0 && /[\w$]/.test(bb[Fb - 1]);) Fb--
        }
        const wb = mb.entries.filter((bb => bb.kind !== Tb().ScriptElementKind.warning));
        return {
          from: Fb,
          options: wb.map((Qb => {
            var Hb, Sb, rb, mb;
            const wb = null !== (Hb = null === (Sb = Qb.replacementSpan) || void 0 === Sb ? void 0 : Sb.start) && void 0 !== Hb ? Hb : Fb,
              Xb = Qb.replacementSpan ? Qb.replacementSpan.start + Qb.replacementSpan.length : Vb.pos,
              Gb = null !== (rb = Qb.insertText) && void 0 !== rb ? rb : Qb.name;
            let kb;
            const ib = () => (kb || bb.getSourceFile(Lb) !== Ab || (kb = bb.languageService.getCompletionEntryDetails(Lb, Vb.pos, Qb.name, {}, Qb.source, {}, Qb.data)), kb),
              ab = {
                label: Qb.name,
                info: () => {
                  var bb;
                  const Lb = Tb().displayPartsToString(null === (bb = ib()) || void 0 === bb ? void 0 : bb.documentation);
                  return Lb ? document.createTextNode(Lb) : null
                },
                apply: bb => {
                  bb.dispatch({
                    changes: {
                      from: wb,
                      to: Xb,
                      insert: Gb
                    },
                    selection: {
                      anchor: wb + Gb.length
                    }
                  })
                }
              };
            return PL.set(ab, {
              details: ib,
              whenVisible: fb,
              knownType: Yb,
              typeKey: `${Qb.name}\0${null!==(mb=Qb.source)&&void 0!==mb?mb:""}`
            }), ab
          }))
        }
      }
    }
    const JL = {
      position: 80,
      render(bb) {
        const Lb = PL.get(bb);
        if (!Lb) return null;
        const Qb = document.createElement("span");
        return Qb.className = "cm-completionDetail", Qb.textContent = Lb.knownType.get(Lb.typeKey) || "\xa0", Lb.whenVisible(Qb, (() => {
          const bb = Lb.details();
          if (bb) {
            const Yb = Tb().displayPartsToString(bb.displayParts);
            Lb.knownType.set(Lb.typeKey, Yb), Qb.textContent = Yb || "\xa0"
          }
        })), Qb
      }
    };
    class eL {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((bb => {
          for (const Yb of bb) {
            var Lb, Qb;
            if (Yb.isIntersecting) null === (Lb = this.observer) || void 0 === Lb || Lb.unobserve(Yb.target), null === (Qb = this.callbacks.get(Yb.target)) || void 0 === Qb || Qb()
          }
        })), this.whenVisible = (bb, Lb) => {
          this.observer ? (this.callbacks.set(bb, Lb), this.observer.observe(bb)) : Lb()
        }
      }
      disconnect() {
        var bb;
        null === (bb = this.observer) || void 0 === bb || bb.disconnect()
      }
    }
    var KL = Qb(1569);
    const pL = new Set(["(", "{", "[", "<"]),
      ML = new Set([")", "}", "]", ">"]),
      oL = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function jL(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Qb(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = [];
        for (const Vb of bb) {
          let bb;
          bb = "punctuation" === Vb.kind ? oL.text : "parameterName" === Vb.kind ? oL.parameterName : Lb, Yb.push({
            str: Vb.text,
            style: {
              color: bb,
              opacity: Qb ? .5 : void 0
            }
          })
        }
        return Yb
      }
      const Yb = [];
      if (Yb.push(...Qb(bb.prefixDisplayParts, oL.text)), bb.parameters.length > 0) {
        Yb.push("\n");
        for (let Vb = 0; Vb < bb.parameters.length; Vb++) {
          const Hb = bb.parameters[Vb];
          Yb.push("\t"), Yb.push(...Qb(Hb.displayParts, oL.parameter, null !== Lb && Vb !== Lb)), Yb.push("\n")
        }
      }
      return Yb.push(...Qb(bb.suffixDisplayParts, oL.suffix)), bb.documentation && (Yb.push("\n\n"), Yb.push(...Qb(bb.documentation, oL.docs))), Yb
    }
    var IL = function(bb) {
      return bb[bb.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", bb[bb.DuplicateIdentifier = 2300] = "DuplicateIdentifier", bb
    }(IL || {});
    const EL = new Set([IL.DuplicateIdentifier]),
      OL = new Set([IL.VariableDefinedElsewhere]),
      BL = new Set([]),
      hL = "/index.js";

    function tL(bb) {
      return "/" + bb
    }

    function CL(bb) {
      return !!bb && ((0, sb.m)(bb) || (0, sb.k)(bb))
    }

    function qL(bb, Lb, Qb) {
      return () => {
        let Yb = [...Lb.languageService.getSemanticDiagnostics(Qb), ...Lb.languageService.getSyntacticDiagnostics(Qb)];
        return Yb = Yb.filter((bb => !(0, Pb.I)(bb.start) && !(0, Pb.I)(bb.length) && !EL.has(bb.code))), bb || (Yb = Yb.filter((bb => !OL.has(bb.code)))), Yb.map((bb => ({
          from: bb.start,
          to: bb.start + bb.length,
          message: "string" === typeof bb.messageText ? bb.messageText : bb.messageText.messageText,
          severity: BL.has(bb.code) ? "warning" : "error"
        })))
      }
    }

    function uL(bb) {
      return Lb => {
        const Qb = document.createElement("div");
        Qb.className = "CodeEditorTooltip";
        let Yb = !1;
        return queueMicrotask((() => {
          Yb || (rb.render((0, KL.jsx)(wb.d, {
            text: bb
          }), Qb), Lb.requestMeasure())
        })), {
          dom: Qb,
          destroy() {
            Yb = !0, queueMicrotask((() => {
              rb.unmountComponentAtNode(Qb)
            }))
          }
        }
      }
    }

    function cL(bb, Lb, Qb) {
      return Yb => {
        var Vb;
        if (!Lb) return [];
        const Hb = null === (Vb = Yb.selection.mk[0]) || void 0 === Vb ? void 0 : Vb.head;
        if (void 0 === Hb) return [];
        const Sb = bb.languageService.getSignatureHelpItems(Qb, Hb, {});
        if (!Sb || !Sb.items.length) return [];
        const rb = Sb.applicableSpan.start - Sb.items[0].prefixDisplayParts.map((bb => bb.text)).join("").length,
          fb = Sb.applicableSpan.start,
          mb = Yb.doc.lineAt(Hb),
          Ab = mb.from,
          Fb = Math.min(mb.to, Hb);
        let wb, Xb;
        return rb < Ab ? (wb = Ab, Xb = Fb) : (wb = rb, Xb = fb), [{
          pos: wb,
          end: Xb,
          above: !1,
          create: uL(jL(Sb.items[0], Sb.argumentIndex))
        }]
      }
    }

    function yL(bb, Lb) {
      return (Qb, Yb, Vb) => {
        const Hb = bb.languageService.getQuickInfoAtPosition(Lb, Yb);
        if (!Hb) return [];
        const Sb = Hb.textSpan.start,
          rb = Hb.textSpan.start + Hb.textSpan.length;
        if (Yb < Sb || Yb >= rb) return [];
        if (Hb.kind === Tb().ScriptElementKind.memberFunctionElement || Hb.kind === Tb().ScriptElementKind.variableElement && "declare" === Hb.kindModifiers) {
          const bb = Hb.displayParts.findIndex((bb => "space" === bb.kind)); - 1 !== bb && (Hb.displayParts = Hb.displayParts.slice(bb));
          const Lb = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Qb = Hb.displayParts.findIndex((bb => "punctuation" === bb.kind && "(" === bb.text)); - 1 !== Qb && (Lb.prefixDisplayParts = Hb.displayParts.slice(0, Qb + 1), Hb.displayParts = Hb.displayParts.slice(Qb + 1));
          const Yb = Hb.displayParts.findLastIndex((bb => "punctuation" === bb.kind && ")" === bb.text)); - 1 !== Yb && (Lb.suffixDisplayParts = Hb.displayParts.slice(Yb), Hb.displayParts = Hb.displayParts.slice(0, Yb));
          let Vb = 0,
            fb = [];
          for (const Sb of Hb.displayParts)
            if (pL.has(Sb.text) ? Vb++ : ML.has(Sb.text) && Vb--, "lineBreak" !== Sb.kind) {
              if ("space" === Sb.kind) {
                if (0 === fb.length) continue;
                fb.push({
                  kind: "space",
                  text: " "
                })
              } else fb.push(Sb);
              0 === Vb && "," === Sb.text && (Lb.parameters.push({
                displayParts: fb
              }), fb = [])
            } return fb.length > 0 && Lb.parameters.push({
            displayParts: fb
          }), Lb.documentation = Hb.documentation, [{
            pos: Sb,
            end: rb,
            above: !0,
            create: uL(jL(Lb))
          }]
        }
        const fb = [];
        for (const bb of Hb.displayParts) fb.push({
          str: bb.text,
          style: {
            color: oL.text
          }
        });
        if (Hb.documentation) {
          fb.push("\n\n");
          for (const bb of Hb.documentation) fb.push({
            str: bb.text,
            style: {
              color: oL.docs
            }
          })
        }
        return [{
          pos: Sb,
          end: rb,
          above: !0,
          create: uL(fb)
        }]
      }
    }
    const WL = {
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
      semicolons: Tb().SemicolonPreference.Insert
    };
    const DL = Hb.g.define(),
      UL = {
        lineNumbers: !0,
        tabSize: 4
      };

    function ZL(bb) {
      let {
        isLobbyCode: Lb,
        code: Qb,
        onChange: rb,
        canEditCode: wb,
        setTemporaryMessage: Gb,
        close: Pb,
        showTooltips: yb,
        lightMode: Wb,
        collabState: Ub,
        onRemoteDocChange: Zb,
        files: nb,
        activePath: vb,
        pluginName: db,
        pluginFile: bL,
        pluginSource: QL,
        setActiveDocReplacer: YL,
        showAiHints: HL,
        canAiChangeCode: SL = wb
      } = bb;
      const [rL, fL] = (0, Sb.useState)(null), mL = null === Ub || void 0 === Ub ? void 0 : Ub.version, AL = null === Ub || void 0 === Ub ? void 0 : Ub.clientID, FL = (0, Sb.useRef)({
        isLobbyCode: Lb,
        files: nb,
        code: Qb,
        activePath: vb
      }), wL = (0, Sb.useRef)(Zb);
      wL.current = Zb;
      const XL = (0, Sb.useRef)(null),
        GL = (0, Sb.useRef)(Ub);
      GL.current = Ub;
      const TL = (0, Sb.useRef)(null),
        aL = (0, Sb.useRef)(null),
        lL = (0, Sb.useRef)(null),
        NL = (0, Sb.useRef)(Pb);
      NL.current = Pb;
      const sL = (0, Sb.useRef)(Qb);
      sL.current = Qb;
      const PL = (0, Sb.useRef)(QL);
      PL.current = QL;
      const eL = function(bb, Lb, Qb, Yb) {
        return Qb ? `/plugin-preview/${Qb}/${null!==Yb&&void 0!==Yb?Yb:"index.ts"}` : bb ? tL(null !== Lb && void 0 !== Lb ? Lb : Nb.g) : hL
      }(Lb, vb, db, bL);
      (0, Sb.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: bb,
            files: Lb,
            code: Qb,
            activePath: Yb
          } = FL.current, Vb = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Tb().ModuleKind.ESNext,
            moduleResolution: Tb().ModuleResolutionKind.Bundler,
            target: Tb().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(lb.f).map((bb => [bb.specifier, [bb.typesVfsPath]])))
            }
          }, Hb = new Map, Sb = [];
          if (bb) {
            const bb = null !== Lb && void 0 !== Lb ? Lb : {
              [Nb.g]: Qb || "\n"
            };
            for (const [Lb, Qb] of Object.entries(bb)) {
              const bb = tL(Lb);
              Hb.set(bb, Qb || "\n"), Sb.push(bb)
            }
            const Vb = tL(null !== Yb && void 0 !== Yb ? Yb : Nb.g);
            Hb.has(Vb) ? Hb.set(Vb, Qb || "\n") : (Hb.set(Vb, Qb || "\n"), Sb.push(Vb)), Hb.set("/node_modules/@bloxd/index.d.ts", Ab.default), Sb.push("/node_modules/@bloxd/index.d.ts");
            for (const Lb of Object.values(lb.f)) {
              Hb.set(Lb.typesVfsPath, Lb.types), Sb.push(Lb.typesVfsPath);
              for (const [bb, Qb] of Object.entries(Lb.files)) {
                const Yb = `/plugin-preview/${Lb.name}/${bb}`;
                Hb.set(Yb, Qb || "\n"), Sb.push(Yb)
              }
            }
          } else Hb.set(hL, Qb || "\n"), Sb.push(hL);
          Hb.set("/globals.d.ts", bb ? mb.b : fb.d), Hb.set("/lib.d.ts", Fb.e), Sb.push("/globals.d.ts", "/lib.d.ts");
          const rb = Xb.d(Hb),
            wb = Xb.f(rb, Sb, Tb(), Vb);
          fL({
            xF: wb,
            fsMap: Hb
          })
        }()
      }), []), (0, Sb.useEffect)((() => {
        var bb, Yb;
        if (!rL || !Lb) return;
        const {
          xF: Vb,
          fsMap: Hb
        } = rL;
        if (function(bb, Lb, Qb) {
            const Yb = new Set;
            for (const [Vb, Hb] of Object.entries(Qb)) {
              const Qb = tL(Vb);
              Yb.add(Qb);
              const Sb = Hb || "\n";
              Lb.get(Qb) !== Sb && (Lb.set(Qb, Sb), zL(bb, Qb, Sb))
            }
            for (const Vb of [...Lb.keys()]) "/globals.d.ts" === Vb || "/lib.d.ts" === Vb || Vb.startsWith("/node_modules/") || Vb.startsWith("/plugin-preview/") || Yb.has(Vb) || (Lb.delete(Vb), bb.getSourceFile(Vb) && bb.deleteFile(Vb))
          }(Vb, Hb, null !== nb && void 0 !== nb ? nb : {
            [Nb.g]: Qb || "\n"
          }), db) return void zL(Vb, eL, QL || "\n");
        const Sb = null !== (bb = null === (Yb = XL.current) || void 0 === Yb ? void 0 : Yb.state.doc.toString()) && void 0 !== bb ? bb : Qb;
        zL(Vb, eL, Sb || "\n")
      }), [nb, vb, rL, db, QL, eL, Qb, Lb]), (0, Sb.useEffect)((() => {
        if (!rL) return;
        const {
          xF: bb
        } = rL;
        zL(bb, eL, (db ? QL : Qb) || "\n")
      }), [Qb, db, QL, eL, rL]), (0, Sb.useEffect)((() => () => {
        aL.current && (aL.current(), aL.current = null)
      }), []), (0, Sb.useEffect)((() => (YL(((bb, Lb) => {
        if (db) return !1;
        const Qb = XL.current,
          Yb = GL.current,
          Vb = Yb ? (0, sb.v)(Yb.docKey) : null;
        if (!Qb || !Yb || TL.current !== Yb.clientID || bb !== Vb) return !1;
        const Hb = Qb.state.doc.toString();
        return Hb !== Lb && Qb.dispatch({
          changes: {
            from: 0,
            to: Hb.length,
            insert: Lb
          }
        }), !0
      })), () => {
        XL.current = null, TL.current = null, YL(null)
      })), [YL, db]);
      const pL = Lb ? db ? null : null !== vb && void 0 !== vb ? vb : Nb.g : iL.e,
        ML = LL(XL, pL);
      VL(XL, Gb), (0, zb.d)("FormatCode", (() => {
        if (!rL || !XL.current || db) return;
        const {
          xF: bb,
          fsMap: Qb
        } = rL, Yb = bb.getSourceFile(eL).getFullText();
        let Vb = 0;
        if (Lb && nb)
          for (const [Lb, rb] of Object.entries(nb)) Lb !== (null !== vb && void 0 !== vb ? vb : Nb.g) && (Vb += rb.length);
        const Hb = function(bb, Lb, Qb, Yb, Vb) {
          const Hb = bb.languageService.getFormattingEditsForDocument(Yb, WL);
          if (!Hb.length) return gb.d.error("Code is already formatted.");
          Hb.sort(((bb, Lb) => Lb.span.start - bb.span.start));
          let Sb = bb.getSourceFile(Yb).getFullText();
          for (const rb of Hb) Sb = Sb.slice(0, rb.span.start) + rb.cS + Sb.slice(rb.span.start + rb.span.length);
          return Sb !== (Qb ? (0, xb.n)(Sb, Vb) : (0, xb.m)(Sb)) ? gb.d.error("Formatting the code will go beyond the character limit.") : gb.d.value(Sb)
        }(bb, 0, Lb, eL, Vb);
        if (Hb.isError()) return void Gb({
          message: Hb.asError().message,
          type: "warning"
        });
        const Sb = Hb.getValue();
        Sb && (XL.current.dispatch({
          changes: {
            from: 0,
            to: Yb.length,
            insert: Sb
          },
          selection: {
            anchor: Sb.length
          }
        }), zL(bb, eL, Sb), rb(Sb))
      }));
      const oL = (0, Sb.useMemo)((() => {
        if (!rL) return [];
        const {
          xF: bb,
          fsMap: Qb
        } = rL;
        ! function(bb, Lb, Qb, Yb) {
          if (bb.getSourceFile(Qb)) return;
          const Vb = Yb || "\n";
          Lb.set(Qb, Vb), bb.createFile(Qb, Vb)
        }(bb, Qb, eL, (db ? PL.current : sL.current) || "\n");
        const Sb = Lb && CL(db ? null !== bL && void 0 !== bL ? bL : "index.ts" : vb),
          rb = [(0, Vb.d)({
            jsx: !1,
            typescript: Sb
          }), Hb.d.highest(Hb.b.domEventHandlers({
            keydown: bb => "Escape" === bb.key ? (NL.current(), bb.stopPropagation(), !0) : (bb.stopPropagation(), !1)
          })), (0, Yb.e)({
            override: [gL(bb, eL)],
            addToOptions: [JL]
          }), Kb.k.fromClass(class {
            constructor(bb) {
              this.view = bb, this.timeout = null, this.scheduleParse()
            }
            update(bb) {
              (bb.docChanged || bb.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const bb = this.view.viewport.to;
                (0, Bb.X)(this.view.state, bb) || (0, Bb.D)(this.view, bb, hb) || this.scheduleParse()
              }), tb))
            }
          }), ...Rb, Hb.b.lineWrapping, Hb.i.define({
            create: cL(bb, yb, eL),
            update(Lb, Qb) {
              const Yb = Qb.effects.some((bb => bb.is(DL)));
              return Qb.docChanged || Qb.selection || Yb ? (zL(bb, eL, Qb.state.doc.toString()), cL(bb, yb, eL)(Qb.state)) : Lb
            },
            provide: bb => Hb.s.computeN([bb], (Lb => Lb.field(bb)))
          }), (0, Hb.o)(yL(bb, eL)), (0, ib.g)(qL(Lb, bb, eL)), Hb.l.fromClass(class {
            constructor(bb) {
              this.view = bb, this.searchPanel = null
            }
            update(bb) {
              const Lb = bb.view.dom.querySelector(".cm-search");
              if (Lb !== this.searchPanel) {
                if (this.searchPanel = Lb, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (bb => {
                  "Escape" === bb.key && (0, kb.d)(this.view), bb.stopPropagation()
                }))
              }
            }
          })];
        HL && !db && rb.push(xL(Lb ? null !== vb && void 0 !== vb ? vb : Nb.g : iL.e, SL));
        const fb = GL.current;
        if (fb && !db) {
          rb.push(... function(bb, Lb, Qb, Yb, Vb) {
            let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Sb = (0, sb.v)(Qb),
              rb = Kb.k.fromClass(class {
                constructor(bb) {
                  this.view = bb, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = ob.i.subscribe("codeCollab", (bb => {
                    bb.docKey === Sb && bb.type === sb.d.Updates && (bb.updates ? this.applyUpdates(bb.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(bb) {
                  const Lb = JSON.parse(bb).map((bb => ({
                    clientID: bb.clientID,
                    changes: eb.ChangeSet.fromJSON(bb.changes)
                  })));
                  Lb.length > 0 && (this.view.dispatch((0, Jb.h)(this.view.state, Lb)), Vb && Vb(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(bb) {
                  Hb && (bb.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const bb = (0, Jb.j)(this.view.state);
                  if (this.pushing || !bb.length) return;
                  const Lb = Date.now() - this.lastPushTime;
                  if (Lb < Ob) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ob - Lb)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Ib);
                  const Qb = (0, Jb.d)(this.view.state),
                    Vb = bb.map((bb => ({
                      clientID: bb.clientID,
                      changes: bb.changes.toJSON()
                    }))),
                    Hb = JSON.stringify(Vb);
                  Hb.length <= sb.f ? pb.gameBridge.send("sendCodeCollab", {
                    XL: sb.b.Push,
                    GL: Sb,
                    TL: Qb,
                    aL: Hb
                  }) : (0, jb.postJsonWithMetricsCookiesAndJsonResponse)(`${Yb.gsUrl}/code/collab-push`, Mb.t["collab-push"].toBuffer({
                    gameNameWithVariation: Yb.gameNameWithVariation,
                    lobbyName: Yb.lobbyName,
                    docKey: Sb,
                    version: Qb,
                    updates: Hb
                  }), {
                    retries: 0
                  }).catch((bb => {
                    console.error("[CodeCollab] HTTP push failed", bb)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const bb = (0, Jb.d)(this.view.state);
                  (0, jb.postJsonWithMetricsCookiesAndJsonResponse)(`${Yb.gsUrl}/code/collab-pull`, Mb.t["collab-pull"].toBuffer({
                    gameNameWithVariation: Yb.gameNameWithVariation,
                    lobbyName: Yb.lobbyName,
                    docKey: Sb,
                    fromVersion: bb
                  }), {
                    retries: 1
                  }).then((bb => {
                    this.destroyed || (bb.fullDoc ? ob.i.YF("codeCollabRejoin", {
                      docKey: Sb,
                      doc: bb.fullDoc,
                      version: bb.version
                    }) : this.applyUpdates(bb.updates))
                  })).catch((bb => {
                    console.error("[CodeCollab] Pull failed", bb)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const bb = Date.now();
                  if (bb - this.lastCursorSent < Eb) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Eb)));
                  this.lastCursorSent = bb;
                  const Lb = this.view.state.selection.main;
                  pb.gameBridge.send("sendCodeCollab", {
                    XL: sb.b.Cursor,
                    GL: Sb,
                    xL: Lb.anchor,
                    zL: Lb.head
                  })
                }
                destroy() {
                  this.destroyed = !0, ob.i.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Jb.b)({
              startVersion: bb,
              clientID: Lb
            }), rb]
          }(mL, AL, fb.docKey, fb.httpConfig, (bb => {
            var Lb;
            null === (Lb = wL.current) || void 0 === Lb || Lb.call(wL, bb)
          }), wb));
          const bb = function(bb, Lb) {
            const Qb = (0, sb.v)(bb);
            return {
              extensions: [Db],
              connect(bb) {
                if (Lb) {
                  const Qb = Lb.map((bb => qb.of({
                    playerId: bb.playerId,
                    playerName: bb.playerName,
                    colour: bb.colour,
                    anchor: bb.anchor,
                    head: bb.head,
                    lastMoved: Date.now()
                  })));
                  Qb.length > 0 && bb.dispatch({
                    effects: Qb
                  })
                }
                const Yb = ob.i.subscribe("codeCollab", (Lb => {
                    if (Lb.docKey === Qb)
                      if (Lb.type === sb.d.RemoteCursor) bb.dispatch({
                        effects: qb.of({
                          playerId: Lb.playerId,
                          playerName: Lb.playerName,
                          colour: Lb.colour,
                          anchor: Lb.anchor,
                          head: Lb.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Lb.type === sb.d.Presence) {
                      const Qb = JSON.parse(Lb.peers),
                        Yb = new Set(Qb.map((bb => bb.playerId))),
                        Vb = bb.state.field(Db),
                        Hb = [];
                      for (const [bb] of Vb.cursors) Yb.has(bb) || Hb.push(ub.of(bb));
                      Hb.length > 0 && bb.dispatch({
                        effects: Hb
                      })
                    }
                  })),
                  Vb = setInterval((() => {
                    bb.dom.isConnected ? bb.dispatch({
                      effects: cb.of(Date.now())
                    }) : clearInterval(Vb)
                  }), Cb);
                return () => {
                  ob.i.unsubscribe(Yb), clearInterval(Vb)
                }
              }
            }
          }(fb.docKey, fb.existingCursors);
          rb.push(...bb.extensions), lL.current = bb.connect
        } else lL.current = null;
        return rb
      }), [Lb, rL, yb, mL, AL, eL, vb, db, bL, wb, HL, SL]);
      if (!rL || !Ub && !db) return (0, KL.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, KL.jsx)(ab.c, {})
      });
      const jL = db ? `plugin-${db}-${null!==bL&&void 0!==bL?bL:"index.ts"}` : Ub ? `collab-${Ub.clientID}` : `local-${Lb}`;
      return (0, KL.jsx)(Hb.m, {
        value: db ? null !== QL && void 0 !== QL ? QL : "" : Qb,
        onChange: rb,
        extensions: oL,
        className: "CodeEditorContent",
        theme: Wb ? kL : "dark",
        editable: wb && !db,
        basicSetup: UL,
        onCreateEditor: bb => {
          var Lb;
          XL.current = bb, TL.current = null !== (Lb = null === Ub || void 0 === Ub ? void 0 : Ub.clientID) && void 0 !== Lb ? Lb : null, ML(bb), aL.current && aL.current(), lL.current && (aL.current = lL.current(bb))
        }
      }, jL)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);