export const id = 645;
export const ids = [645];
export const modules = {
  56075: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => rM
    });
    var Ps = qs(56078),
      as = qs(56121),
      Ys = qs(56126),
      bs = qs(60),
      gs = qs(74),
      vs = qs(56140),
      Fs = qs(56145),
      zs = qs(6472),
      Xs = qs(56149),
      ds = qs(2334),
      os = qs(56155),
      Bs = qs(56172),
      Os = qs.n(Bs),
      is = qs(56131),
      Ds = qs(56138),
      ts = qs(1796),
      Gs = qs(39804),
      Zs = qs(789),
      Us = qs(3813),
      Qs = qs(38838),
      Ws = qs(1777),
      Es = qs(766),
      cs = qs(1504),
      Ss = qs(56223),
      ps = qs(56083),
      Hs = qs(56091),
      Ks = qs(2375),
      ns = qs(2875),
      Is = qs(28),
      ks = qs(1377);
    const xs = 1e4,
      Ls = 250,
      Ts = 250;
    var ls = qs(56106);
    const As = 50,
      fs = 100;
    const Rs = 2e3,
      ys = ps.M.define(),
      Cs = ps.M.define(),
      es = ps.M.define();
    class hs extends Hs.p {
      constructor(ss, Ms, qs) {
        super(), this.colour = ss, this.playerName = Ms, this.showName = qs
      }
      toDOM() {
        const ss = document.createElement("span");
        ss.className = "cm-remote-cursor-wrapper", ss.style.borderLeftColor = this.colour;
        const Ms = document.createElement("span");
        if (Ms.className = "cm-remote-cursor", Ms.style.borderLeftColor = this.colour, ss.appendChild(Ms), this.showName) {
          const Ms = document.createElement("span");
          Ms.className = "cm-remote-cursor-name", Ms.style.backgroundColor = this.colour, Ms.textContent = this.playerName, ss.appendChild(Ms)
        }
        return ss
      }
      eq(ss) {
        return this.colour === ss.colour && this.playerName === ss.playerName && this.showName === ss.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ns(ss, Ms) {
      const qs = [],
        Ps = [];
      for (const [, bs] of ss) {
        const ss = Ms - bs.lastMoved < Rs;
        if (qs.push({
            pos: bs.head,
            decoration: Hs.e.widget({
              widget: new hs(bs.colour, bs.playerName, ss),
              side: 1
            })
          }), bs.anchor !== bs.head) {
          const ss = Math.min(bs.anchor, bs.head),
            Ms = Math.max(bs.anchor, bs.head);
          Ps.push({
            from: ss,
            to: Ms,
            decoration: Hs.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${bs.colour}33`
              }
            })
          })
        }
      }
      const as = new ps.B,
        Ys = [];
      for (const bs of qs) Ys.push({
        bias: 1,
        deco: bs.decoration,
        from: bs.pos,
        to: bs.pos
      });
      for (const bs of Ps) Ys.push({
        bias: 0,
        deco: bs.decoration,
        from: bs.from,
        to: bs.to
      });
      Ys.sort(((ss, Ms) => ss.from - Ms.from || ss.deco.startSide - Ms.deco.startSide || ss.bias - Ms.bias));
      for (const bs of Ys) as.add(bs.from, bs.to, bs.deco);
      return as.finish()
    }
    const us = ps.P.define({
      create: () => ({
        cursors: new Map,
        AP: Hs.e.none
      }),
      update(ss, Ms) {
        let qs = ss.cursors,
          Ps = !1;
        if (Ms.docChanged) {
          const ss = new Map;
          for (const [Ps, as] of qs) ss.set(Ps, {
            ...as,
            anchor: Ms.changes.mapPos(as.anchor, 1),
            head: Ms.changes.mapPos(as.head, 1)
          });
          qs = ss, Ps = !0
        }
        for (const as of Ms.effects)
          if (as.is(ys)) {
            if (!Number.isInteger(as.value.anchor) || !Number.isInteger(as.value.head)) {
              console.warn(`Code Editor: ignored player ${as.value.playerId}'s cursor at ${as.value.anchor}-${as.value.head}`);
              continue
            }
            const Ys = Ms.state.doc.length,
              bs = {
                ...as.value,
                anchor: Math.min(as.value.anchor, Ys),
                head: Math.min(as.value.head, Ys)
              };
            qs === ss.cursors && (qs = new Map(qs)), qs.set(bs.playerId, bs), Ps = !0
          } else as.is(Cs) ? qs.has(as.value) && (qs === ss.cursors && (qs = new Map(qs)), qs.delete(as.value), Ps = !0) : as.is(es) && (Ps = !0);
        return Ps ? {
          cursors: qs,
          AP: Ns(qs, Date.now())
        } : ss
      },
      provide: ss => Hs.h.AP.from(ss, (ss => ss.AP))
    });
    const Vs = ps.M.define(),
      ws = Hs.e.mark({
        class: "CodeInsertFlash"
      }),
      rs = ps.P.define({
        create: () => Hs.e.none,
        update(ss, Ms) {
          let qs = ss.map(Ms.changes);
          for (const Ps of Ms.effects) Ps.is(Vs) && (qs = Ps.value ? Hs.e.set(ws.range(Ps.value.from, Ps.value.to)) : Hs.e.none);
          return qs
        },
        provide: ss => Hs.h.AP.from(ss)
      }),
      ms = ps.P.define({
        create: () => !1,
        update: (ss, Ms) => ss || void 0 !== Ms.annotation(ps.X.userEvent) && !Ms.annotation(ps.X.remote)
      }),
      sM = [rs, ms];

    function MM(ss) {
      return ss.field(ms)
    }
    const qM = 3e4;

    function PM(ss, Ms) {
      const qs = (0, bs.useRef)(null);
      (0, bs.useEffect)((() => {
        var ss;
        (null === (ss = qs.current) || void 0 === ss ? void 0 : ss.path) !== Ms && (qs.current = null)
      }), [Ms]);
      const Ps = ss => {
        var Ps;
        const as = qs.current;
        if (null === ss || void 0 === ss || !ss.dom.isConnected || !as || as.path !== Ms) return;
        qs.current = null;
        const {
          uz: bs
        } = as;
        if (bs && null !== bs.text && performance.now() - bs.at < qM) {
          const Ms = function(ss, Ms) {
            if (ss === Ms) return null;
            const qs = Math.min(ss.length, Ms.length);
            let Ps = 0;
            for (; Ps < qs && ss[Ps] === Ms[Ps];) Ps++;
            let as = 0;
            for (; as < qs - Ps && ss[ss.length - 1 - as] === Ms[Ms.length - 1 - as];) as++;
            return {
              from: Ps,
              to: ss.length - as,
              insert: Ms.slice(Ps, Ms.length - as)
            }
          }(ss.state.doc.toString(), bs.text);
          null !== Ms && ss.dispatch({
            changes: Ms,
            userEvent: bs.placed ? "input" : void 0
          })
        }
        const {
          doc: gs
        } = ss.state, vs = gs.line(Math.min(Math.max(as.line, 1), gs.lines)), Fs = vs.from + Math.min(null !== (Ps = as.column) && void 0 !== Ps ? Ps : 0, vs.length);
        ss.dispatch({
          selection: {
            anchor: Fs
          },
          effects: Ys.e.scrollIntoView(Fs, {
            y: "center"
          }),
          userEvent: null !== bs && void 0 !== bs && bs.placed ? "select" : void 0
        }), !1 !== (null === bs || void 0 === bs ? void 0 : bs.focused) && ss.focus()
      };
      return (0, Ws.f)("CodeEditorGoToLine", (Ms => {
        qs.current = Ms, Ps(ss.current)
      })), (0, Ws.f)("CodeEditorKeepEdits", (() => {
        const Ps = ss.current;
        if (null === Ps || !Ps.dom.isConnected || null === Ms) return;
        const {
          doc: as,
          selection: Ys
        } = Ps.state, {
          head: bs
        } = Ys.main, gs = as.lineAt(bs), vs = {
          text: (0, Ss.j)(Ps.state).length > 0 ? as.toString() : null,
          at: performance.now(),
          focused: Ps.hasFocus,
          placed: MM(Ps.state)
        };
        qs.current = {
          path: Ms,
          line: gs.number,
          column: bs - gs.from,
          uz: vs
        }
      })), ss => {
        var as;
        const Ys = qs.current;
        !1 === (null === Ys || void 0 === Ys || null === (as = Ys.uz) || void 0 === as ? void 0 : as.focused) && Ys.path === Ms || ss.focus(), Ps(ss)
      }
    }
    var aM = qs(5649),
      YM = qs(1467);

    function bM(ss, Ms) {
      const {
        t: qs
      } = (0, YM.H)();
      (0, Ws.f)("CodeEditorInsertText", (Ps => {
        let {
          text: as,
          focus: Ys
        } = Ps;
        const bs = ss.current,
          gs = null !== bs && void 0 !== bs && bs.dom.isConnected ? function(ss, Ms) {
            if (!MM(ss)) return null;
            const {
              from: qs,
              to: Ps
            } = ss.selection.main, as = qs + Ms.length;
            return {
              changes: {
                from: qs,
                to: Ps,
                insert: Ms
              },
              selection: {
                anchor: as
              },
              effects: [Hs.h.scrollIntoView(as, {
                y: "center"
              }), Vs.of({
                from: qs,
                to: as
              })],
              userEvent: "input"
            }
          }(bs.state, as) : null;
        null !== bs && null !== gs ? (bs.dispatch(gs), Ys && bs.focus(), setTimeout((() => {
          bs.dom.isConnected && bs.dispatch({
            effects: Vs.of(null)
          })
        }), 1500)) : (0, aM.d)(as).then((() => {
          Ms({
            message: qs("codeEditorWorld:pickCopied", {
              coords: as
            }),
            type: "success"
          })
        }), (ss => {
          console.error("Pick could not copy the coordinates", ss), Ms({
            message: qs("codeEditorWorld:pickPlaceCursor", {
              coords: as
            }),
            type: "warning"
          })
        }))
      }))
    }
    var gM = qs(56115);
    const vM = "#e45649",
      FM = "#383a42",
      zM = "#696c77",
      XM = "#986801",
      dM = "#e5e5e6",
      oM = "#fafafa",
      BM = "#eaeaeb",
      OM = "#526fff",
      JM = Hs.h.theme({
        "&": {
          color: FM,
          backgroundColor: oM
        },
        ".cm-content": {
          caretColor: OM
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: OM
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: FM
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
          backgroundColor: oM,
          color: zM,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: dM
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: BM
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: BM,
          borderBottomColor: BM
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: dM,
            color: FM
          }
        }
      }, {
        dark: !1
      }),
      iM = ls.e.define([{
        tag: gM.i.keyword,
        color: "#a626a4"
      }, {
        tag: [gM.i.name, gM.i.deleted, gM.i.character, gM.i.propertyName, gM.i.macroName],
        color: vM
      }, {
        tag: [gM.i.function(gM.i.variableName), gM.i.labelName],
        color: "#4078f2"
      }, {
        tag: [gM.i.color, gM.i.constant(gM.i.name), gM.i.standard(gM.i.name)],
        color: XM
      }, {
        tag: [gM.i.definition(gM.i.name), gM.i.separator],
        color: FM
      }, {
        tag: [gM.i.typeName, gM.i.className, gM.i.number, gM.i.changed, gM.i.annotation, gM.i.modifier, gM.i.self, gM.i.namespace],
        color: "#c18401"
      }, {
        tag: [gM.i.operator, gM.i.operatorKeyword, gM.i.url, gM.i.escape, gM.i.regexp, gM.i.link, gM.i.special(gM.i.string)],
        color: "#0184bc"
      }, {
        tag: [gM.i.meta, gM.i.comment],
        color: zM
      }, {
        tag: gM.i.strong,
        fontWeight: "bold"
      }, {
        tag: gM.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: gM.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gM.i.link,
        color: zM,
        textDecoration: "underline"
      }, {
        tag: gM.i.heading,
        fontWeight: "bold",
        color: vM
      }, {
        tag: [gM.i.atom, gM.i.bool, gM.i.special(gM.i.variableName)],
        color: XM
      }, {
        tag: [gM.i.processingInstruction, gM.i.string, gM.i.inserted],
        color: "#50a14f"
      }, {
        tag: gM.i.invalid,
        color: "#000000"
      }]),
      DM = [JM, (0, ls.kb)(iM)];
    var tM = qs(39892),
      GM = qs(56226);
    const ZM = Ys.h.define(),
      UM = Ys.k.define({
        create: () => !1,
        update(ss, Ms) {
          for (const qs of Ms.effects) qs.is(ZM) && (ss = qs.value);
          return ss
        }
      }),
      QM = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function WM(ss, Ms) {
      return [UM, Ys.o.fromClass(class {
        constructor(ss) {
          this.view = ss, this.onDown = ss => {
            const Ms = ss.target instanceof Element && null !== ss.target.closest(".cm-tooltip");
            0 !== ss.button || Ms || this.view.state.field(UM) || this.view.dispatch({
              effects: ZM.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(UM) && this.view.dispatch({
              effects: ZM.of(!1)
            })
          }, ss.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Ys.w.compute(["selection", UM], (qs => function(ss, Ms, qs) {
        const Ps = ss.selection.main;
        return Ps.empty || ss.field(UM) || ss.sliceDoc(Ps.from, Ps.to).trim().length < 2 ? null : {
          pos: Ps.from,
          above: !0,
          create: ss => {
            const Ps = document.createElement("div");
            Ps.className = "CodeSelectionActions", Ps.setAttribute("role", "toolbar"), Ps.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: as,
                label: Ys
              }
              of QM) {
              if (!qs && "explain" !== as) continue;
              const bs = document.createElement("button");
              bs.type = "button", bs.textContent = Ys, "change" !== as && (bs.title = GM.e, bs.dataset.asksAi = "true"), bs.addEventListener("mousedown", (ss => {
                ss.preventDefault()
              })), bs.addEventListener("click", (() => {
                const qs = ss.state.selection.main;
                if (qs.empty) return;
                const Ps = {
                  action: as,
                  path: Ms,
                  fromLine: ss.state.doc.lineAt(qs.from).number,
                  toLine: ss.state.doc.lineAt(qs.to > qs.from && ss.state.doc.lineAt(qs.to).from === qs.to ? qs.to - 1 : qs.to).number,
                  text: ss.state.sliceDoc(qs.from, qs.to)
                };
                Is.l.ez("WorldCodeAiSelection", Ps), ss.dispatch({
                  selection: {
                    anchor: qs.to
                  }
                })
              })), Ps.appendChild(bs)
            }
            return {
              dom: Ps
            }
          }
        }
      }(qs, ss, Ms)))]
    }

    function EM(ss, Ms, qs) {
      const Ps = qs || "\n",
        as = ss.getSourceFile(Ms);
      (null === as || void 0 === as ? void 0 : as.text) !== Ps && (as && ss.deleteFile(Ms), ss.createFile(Ms, Ps))
    }
    const cM = new WeakMap;

    function SM(ss, Ms) {
      let qs;
      const Ps = new Map;
      return as => {
        var Ys, bs, gs;
        null === (Ys = qs) || void 0 === Ys || Ys.disconnect(), qs = new HM;
        const vs = qs.whenVisible,
          Fs = ss.languageService.getCompletionsAtPosition(Ms, as.pos, {}),
          zs = ss.getSourceFile(Ms);
        if (!Fs) return {
          from: as.pos,
          options: []
        };
        let Xs = null !== (bs = null === (gs = Fs.optionalReplacementSpan) || void 0 === gs ? void 0 : gs.start) && void 0 !== bs ? bs : as.pos;
        if (!Fs.optionalReplacementSpan) {
          const ss = as.state.doc.sliceString(0, as.pos);
          for (; Xs > 0 && /[\w$]/.test(ss[Xs - 1]);) Xs--
        }
        const ds = Fs.entries.filter((ss => ss.kind !== Os().ScriptElementKind.warning));
        return {
          from: Xs,
          options: ds.map((qs => {
            var Ys, bs, gs, Fs;
            const ds = null !== (Ys = null === (bs = qs.replacementSpan) || void 0 === bs ? void 0 : bs.start) && void 0 !== Ys ? Ys : Xs,
              os = qs.replacementSpan ? qs.replacementSpan.start + qs.replacementSpan.length : as.pos,
              Bs = null !== (gs = qs.insertText) && void 0 !== gs ? gs : qs.name;
            let is;
            const Ds = () => (is || ss.getSourceFile(Ms) !== zs || (is = ss.languageService.getCompletionEntryDetails(Ms, as.pos, qs.name, {}, qs.source, {}, qs.data)), is),
              ts = {
                label: qs.name,
                info: () => {
                  var ss;
                  const Ms = Os().displayPartsToString(null === (ss = Ds()) || void 0 === ss ? void 0 : ss.documentation);
                  return Ms ? document.createTextNode(Ms) : null
                },
                apply: ss => {
                  ss.dispatch({
                    changes: {
                      from: ds,
                      to: os,
                      insert: Bs
                    },
                    selection: {
                      anchor: ds + Bs.length
                    }
                  })
                }
              };
            return cM.set(ts, {
              details: Ds,
              whenVisible: vs,
              knownType: Ps,
              typeKey: `${qs.name}\0${null!==(Fs=qs.source)&&void 0!==Fs?Fs:""}`
            }), ts
          }))
        }
      }
    }
    const pM = {
      position: 80,
      render(ss) {
        const Ms = cM.get(ss);
        if (!Ms) return null;
        const qs = document.createElement("span");
        return qs.className = "cm-completionDetail", qs.textContent = Ms.knownType.get(Ms.typeKey) || "\xa0", Ms.whenVisible(qs, (() => {
          const ss = Ms.details();
          if (ss) {
            const Ps = Os().displayPartsToString(ss.displayParts);
            Ms.knownType.set(Ms.typeKey, Ps), qs.textContent = Ps || "\xa0"
          }
        })), qs
      }
    };
    class HM {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ss => {
          for (const Ps of ss) {
            var Ms, qs;
            if (Ps.isIntersecting) null === (Ms = this.observer) || void 0 === Ms || Ms.unobserve(Ps.target), null === (qs = this.callbacks.get(Ps.target)) || void 0 === qs || qs()
          }
        })), this.whenVisible = (ss, Ms) => {
          this.observer ? (this.callbacks.set(ss, Ms), this.observer.observe(ss)) : Ms()
        }
      }
      disconnect() {
        var ss;
        null === (ss = this.observer) || void 0 === ss || ss.disconnect()
      }
    }
    var KM = qs(1552);
    const nM = new Set(["(", "{", "[", "<"]),
      IM = new Set([")", "}", "]", ">"]),
      kM = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function xM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function qs(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = [];
        for (const as of ss) {
          let ss;
          ss = "punctuation" === as.kind ? kM.text : "parameterName" === as.kind ? kM.parameterName : Ms, Ps.push({
            str: as.text,
            style: {
              color: ss,
              opacity: qs ? .5 : void 0
            }
          })
        }
        return Ps
      }
      const Ps = [];
      if (Ps.push(...qs(ss.prefixDisplayParts, kM.text)), ss.parameters.length > 0) {
        Ps.push("\n");
        for (let as = 0; as < ss.parameters.length; as++) {
          const Ys = ss.parameters[as];
          Ps.push("\t"), Ps.push(...qs(Ys.displayParts, kM.parameter, null !== Ms && as !== Ms)), Ps.push("\n")
        }
      }
      return Ps.push(...qs(ss.suffixDisplayParts, kM.suffix)), ss.documentation && (Ps.push("\n\n"), Ps.push(...qs(ss.documentation, kM.docs))), Ps
    }
    var LM = function(ss) {
      return ss[ss.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ss[ss.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ss
    }(LM || {});
    const TM = new Set([LM.DuplicateIdentifier]),
      lM = new Set([LM.VariableDefinedElsewhere]),
      AM = new Set([]),
      fM = "/index.js";

    function RM(ss) {
      return "/" + ss
    }

    function yM(ss) {
      return !!ss && ((0, Us.q)(ss) || (0, Us.o)(ss))
    }

    function CM(ss, Ms, qs) {
      return () => {
        let Ps = [...Ms.languageService.getSemanticDiagnostics(qs), ...Ms.languageService.getSyntacticDiagnostics(qs)];
        return Ps = Ps.filter((ss => !(0, Es.F)(ss.start) && !(0, Es.F)(ss.length) && !TM.has(ss.code))), ss || (Ps = Ps.filter((ss => !lM.has(ss.code)))), Ps.map((ss => ({
          from: ss.start,
          to: ss.start + ss.length,
          message: "string" === typeof ss.messageText ? ss.messageText : ss.messageText.messageText,
          severity: AM.has(ss.code) ? "warning" : "error"
        })))
      }
    }

    function eM(ss) {
      return Ms => {
        const qs = document.createElement("div");
        qs.className = "CodeEditorTooltip";
        let Ps = !1;
        return queueMicrotask((() => {
          Ps || (gs.render((0, KM.jsx)(ds.c, {
            text: ss
          }), qs), Ms.requestMeasure())
        })), {
          dom: qs,
          destroy() {
            Ps = !0, queueMicrotask((() => {
              gs.unmountComponentAtNode(qs)
            }))
          }
        }
      }
    }

    function hM(ss, Ms, qs) {
      return Ps => {
        var as;
        if (!Ms) return [];
        const Ys = null === (as = Ps.selection.GJ[0]) || void 0 === as ? void 0 : as.head;
        if (void 0 === Ys) return [];
        const bs = ss.languageService.getSignatureHelpItems(qs, Ys, {});
        if (!bs || !bs.items.length) return [];
        const gs = bs.applicableSpan.start - bs.items[0].prefixDisplayParts.map((ss => ss.text)).join("").length,
          vs = bs.applicableSpan.start,
          Fs = Ps.doc.lineAt(Ys),
          zs = Fs.from,
          Xs = Math.min(Fs.to, Ys);
        let ds, os;
        return gs < zs ? (ds = zs, os = Xs) : (ds = gs, os = vs), [{
          pos: ds,
          end: os,
          above: !1,
          create: eM(xM(bs.items[0], bs.argumentIndex))
        }]
      }
    }

    function NM(ss, Ms) {
      return (qs, Ps, as) => {
        const Ys = ss.languageService.getQuickInfoAtPosition(Ms, Ps);
        if (!Ys) return [];
        const bs = Ys.textSpan.start,
          gs = Ys.textSpan.start + Ys.textSpan.length;
        if (Ps < bs || Ps >= gs) return [];
        if (Ys.kind === Os().ScriptElementKind.memberFunctionElement || Ys.kind === Os().ScriptElementKind.variableElement && "declare" === Ys.kindModifiers) {
          const ss = Ys.displayParts.findIndex((ss => "space" === ss.kind)); - 1 !== ss && (Ys.displayParts = Ys.displayParts.slice(ss));
          const Ms = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            qs = Ys.displayParts.findIndex((ss => "punctuation" === ss.kind && "(" === ss.text)); - 1 !== qs && (Ms.prefixDisplayParts = Ys.displayParts.slice(0, qs + 1), Ys.displayParts = Ys.displayParts.slice(qs + 1));
          const Ps = Ys.displayParts.findLastIndex((ss => "punctuation" === ss.kind && ")" === ss.text)); - 1 !== Ps && (Ms.suffixDisplayParts = Ys.displayParts.slice(Ps), Ys.displayParts = Ys.displayParts.slice(0, Ps));
          let as = 0,
            vs = [];
          for (const bs of Ys.displayParts)
            if (nM.has(bs.text) ? as++ : IM.has(bs.text) && as--, "lineBreak" !== bs.kind) {
              if ("space" === bs.kind) {
                if (0 === vs.length) continue;
                vs.push({
                  kind: "space",
                  text: " "
                })
              } else vs.push(bs);
              0 === as && "," === bs.text && (Ms.parameters.push({
                displayParts: vs
              }), vs = [])
            } return vs.length > 0 && Ms.parameters.push({
            displayParts: vs
          }), Ms.documentation = Ys.documentation, [{
            pos: bs,
            end: gs,
            above: !0,
            create: eM(xM(Ms))
          }]
        }
        const vs = [];
        for (const ss of Ys.displayParts) vs.push({
          str: ss.text,
          style: {
            color: kM.text
          }
        });
        if (Ys.documentation) {
          vs.push("\n\n");
          for (const ss of Ys.documentation) vs.push({
            str: ss.text,
            style: {
              color: kM.docs
            }
          })
        }
        return [{
          pos: bs,
          end: gs,
          above: !0,
          create: eM(vs)
        }]
      }
    }
    const uM = {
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
      semicolons: Os().SemicolonPreference.Insert
    };
    const VM = Ys.h.define(),
      wM = {
        lineNumbers: !0,
        tabSize: 4
      };

    function rM(ss) {
      let {
        isLobbyCode: Ms,
        code: qs,
        onChange: gs,
        canEditCode: ds,
        setTemporaryMessage: Bs,
        close: Es,
        showTooltips: hs,
        lightMode: Ns,
        collabState: Vs,
        onRemoteDocChange: ws,
        files: rs,
        activePath: ms,
        pluginName: MM,
        pluginFile: qM,
        pluginSource: aM,
        setActiveDocReplacer: YM,
        showAiHints: gM,
        canAiChangeCode: vM = ds
      } = ss;
      const [FM, zM] = (0, bs.useState)(null), XM = null === Vs || void 0 === Vs ? void 0 : Vs.version, dM = null === Vs || void 0 === Vs ? void 0 : Vs.clientID, oM = (0, bs.useRef)({
        isLobbyCode: Ms,
        files: rs,
        code: qs,
        activePath: ms
      }), BM = (0, bs.useRef)(ws);
      BM.current = ws;
      const OM = (0, bs.useRef)(null),
        JM = (0, bs.useRef)(Vs);
      JM.current = Vs;
      const iM = (0, bs.useRef)(null),
        GM = (0, bs.useRef)(null),
        ZM = (0, bs.useRef)(null),
        UM = (0, bs.useRef)(Es);
      UM.current = Es;
      const QM = (0, bs.useRef)(qs);
      QM.current = qs;
      const cM = (0, bs.useRef)(aM);
      cM.current = aM;
      const HM = function(ss, Ms, qs, Ps) {
        return qs ? `/plugin-preview/${qs}/${null!==Ps&&void 0!==Ps?Ps:"index.ts"}` : ss ? RM(null !== Ms && void 0 !== Ms ? Ms : Zs.g) : fM
      }(Ms, ms, MM, qM);
      (0, bs.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ss,
            files: Ms,
            code: qs,
            activePath: Ps
          } = oM.current, as = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Os().ModuleKind.ESNext,
            moduleResolution: Os().ModuleResolutionKind.Bundler,
            target: Os().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Gs.d).map((ss => [ss.specifier, [ss.typesVfsPath]])))
            }
          }, Ys = new Map, bs = [];
          if (ss) {
            const ss = null !== Ms && void 0 !== Ms ? Ms : {
              [Zs.g]: qs || "\n"
            };
            for (const [Ms, qs] of Object.entries(ss)) {
              const ss = RM(Ms);
              Ys.set(ss, qs || "\n"), bs.push(ss)
            }
            const as = RM(null !== Ps && void 0 !== Ps ? Ps : Zs.g);
            Ys.has(as) ? Ys.set(as, qs || "\n") : (Ys.set(as, qs || "\n"), bs.push(as)), Ys.set("/node_modules/@bloxd/index.d.ts", zs.default), bs.push("/node_modules/@bloxd/index.d.ts");
            for (const Ms of Object.values(Gs.d)) {
              Ys.set(Ms.typesVfsPath, Ms.types), bs.push(Ms.typesVfsPath);
              for (const [ss, qs] of Object.entries(Ms.files)) {
                const Ps = `/plugin-preview/${Ms.name}/${ss}`;
                Ys.set(Ps, qs || "\n"), bs.push(Ps)
              }
            }
          } else Ys.set(fM, qs || "\n"), bs.push(fM);
          Ys.set("/globals.d.ts", ss ? Fs.b : vs.c), Ys.set("/lib.d.ts", Xs.e), bs.push("/globals.d.ts", "/lib.d.ts");
          const gs = os.d(Ys),
            ds = os.e(gs, bs, Os(), as);
          zM({
            zX: ds,
            fsMap: Ys
          })
        }()
      }), []), (0, bs.useEffect)((() => {
        var ss, Ps;
        if (!FM || !Ms) return;
        const {
          zX: as,
          fsMap: Ys
        } = FM;
        if (function(ss, Ms, qs) {
            const Ps = new Set;
            for (const [as, Ys] of Object.entries(qs)) {
              const qs = RM(as);
              Ps.add(qs);
              const bs = Ys || "\n";
              Ms.get(qs) !== bs && (Ms.set(qs, bs), EM(ss, qs, bs))
            }
            for (const as of [...Ms.keys()]) "/globals.d.ts" === as || "/lib.d.ts" === as || as.startsWith("/node_modules/") || as.startsWith("/plugin-preview/") || Ps.has(as) || (Ms.delete(as), ss.getSourceFile(as) && ss.deleteFile(as))
          }(as, Ys, null !== rs && void 0 !== rs ? rs : {
            [Zs.g]: qs || "\n"
          }), MM) return void EM(as, HM, aM || "\n");
        const bs = null !== (ss = null === (Ps = OM.current) || void 0 === Ps ? void 0 : Ps.state.doc.toString()) && void 0 !== ss ? ss : qs;
        EM(as, HM, bs || "\n")
      }), [rs, ms, FM, MM, aM, HM, qs, Ms]), (0, bs.useEffect)((() => {
        if (!FM) return;
        const {
          zX: ss
        } = FM;
        EM(ss, HM, (MM ? aM : qs) || "\n")
      }), [qs, MM, aM, HM, FM]), (0, bs.useEffect)((() => () => {
        GM.current && (GM.current(), GM.current = null)
      }), []), (0, bs.useEffect)((() => (YM(((ss, Ms) => {
        if (MM) return !1;
        const qs = OM.current,
          Ps = JM.current,
          as = Ps ? (0, Us.y)(Ps.docKey) : null;
        if (!qs || !Ps || iM.current !== Ps.clientID || ss !== as) return !1;
        const Ys = qs.state.doc.toString();
        return Ys !== Ms && qs.dispatch({
          changes: {
            from: 0,
            to: Ys.length,
            insert: Ms
          }
        }), !0
      })), () => {
        OM.current = null, iM.current = null, YM(null)
      })), [YM, MM]);
      const nM = Ms ? MM ? null : null !== ms && void 0 !== ms ? ms : Zs.g : tM.e,
        IM = PM(OM, nM);
      bM(OM, Bs), (0, Ws.f)("FormatCode", (() => {
        if (!FM || !OM.current || MM) return;
        const {
          zX: ss,
          fsMap: qs
        } = FM, Ps = ss.getSourceFile(HM).getFullText();
        let as = 0;
        if (Ms && rs)
          for (const [Ms, gs] of Object.entries(rs)) Ms !== (null !== ms && void 0 !== ms ? ms : Zs.g) && (as += gs.length);
        const Ys = function(ss, Ms, qs, Ps, as) {
          const Ys = ss.languageService.getFormattingEditsForDocument(Ps, uM);
          if (!Ys.length) return cs.b.error("Code is already formatted.");
          Ys.sort(((ss, Ms) => Ms.span.start - ss.span.start));
          let bs = ss.getSourceFile(Ps).getFullText();
          for (const gs of Ys) bs = bs.slice(0, gs.span.start) + gs.lg + bs.slice(gs.span.start + gs.span.length);
          return bs !== (qs ? (0, Qs.p)(bs, as) : (0, Qs.l)(bs)) ? cs.b.error("Formatting the code will go beyond the character limit.") : cs.b.value(bs)
        }(ss, 0, Ms, HM, as);
        if (Ys.isError()) return void Bs({
          message: Ys.asError().message,
          type: "warning"
        });
        const bs = Ys.getValue();
        bs && (OM.current.dispatch({
          changes: {
            from: 0,
            to: Ps.length,
            insert: bs
          },
          selection: {
            anchor: bs.length
          }
        }), EM(ss, HM, bs), gs(bs))
      }));
      const kM = (0, bs.useMemo)((() => {
        if (!FM) return [];
        const {
          zX: ss,
          fsMap: qs
        } = FM;
        ! function(ss, Ms, qs, Ps) {
          if (ss.getSourceFile(qs)) return;
          const as = Ps || "\n";
          Ms.set(qs, as), ss.createFile(qs, as)
        }(ss, qs, HM, (MM ? cM.current : QM.current) || "\n");
        const bs = Ms && yM(MM ? null !== qM && void 0 !== qM ? qM : "index.ts" : ms),
          gs = [(0, as.d)({
            jsx: !1,
            typescript: bs
          }), Ys.f.highest(Ys.e.domEventHandlers({
            keydown: ss => "Escape" === ss.key ? (UM.current(), ss.stopPropagation(), !0) : (ss.stopPropagation(), !1)
          })), (0, Ps.e)({
            override: [SM(ss, HM)],
            addToOptions: [pM]
          }), Hs.n.fromClass(class {
            constructor(ss) {
              this.view = ss, this.timeout = null, this.scheduleParse()
            }
            update(ss) {
              (ss.docChanged || ss.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ss = this.view.viewport.to;
                (0, ls.nb)(this.view.state, ss) || (0, ls.Q)(this.view, ss, As) || this.scheduleParse()
              }), fs))
            }
          }), ...sM, Ys.e.lineWrapping, Ys.k.define({
            create: hM(ss, hs, HM),
            update(Ms, qs) {
              const Ps = qs.effects.some((ss => ss.is(VM)));
              return qs.docChanged || qs.selection || Ps ? (EM(ss, HM, qs.state.doc.toString()), hM(ss, hs, HM)(qs.state)) : Ms
            },
            provide: ss => Ys.w.computeN([ss], (Ms => Ms.field(ss)))
          }), (0, Ys.u)(NM(ss, HM)), (0, Ds.f)(CM(Ms, ss, HM)), Ys.o.fromClass(class {
            constructor(ss) {
              this.view = ss, this.searchPanel = null
            }
            update(ss) {
              const Ms = ss.view.dom.querySelector(".cm-search");
              if (Ms !== this.searchPanel) {
                if (this.searchPanel = Ms, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ss => {
                  "Escape" === ss.key && (0, is.b)(this.view), ss.stopPropagation()
                }))
              }
            }
          })];
        gM && !MM && gs.push(WM(Ms ? null !== ms && void 0 !== ms ? ms : Zs.g : tM.e, vM));
        const vs = JM.current;
        if (vs && !MM) {
          gs.push(... function(ss, Ms, qs, Ps, as) {
            let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const bs = (0, Us.y)(qs),
              gs = Hs.n.fromClass(class {
                constructor(ss) {
                  this.view = ss, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Is.l.subscribe("codeCollab", (ss => {
                    ss.docKey === bs && ss.type === Us.h.Updates && (ss.updates ? this.applyUpdates(ss.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ss) {
                  const Ms = JSON.parse(ss).map((ss => ({
                    clientID: ss.clientID,
                    changes: ps.ChangeSet.fromJSON(ss.changes)
                  })));
                  Ms.length > 0 && (this.view.dispatch((0, Ss.g)(this.view.state, Ms)), as && as(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ss) {
                  Ys && (ss.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ss = (0, Ss.j)(this.view.state);
                  if (this.pushing || !ss.length) return;
                  const Ms = Date.now() - this.lastPushTime;
                  if (Ms < Ts) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ts - Ms)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), xs);
                  const qs = (0, Ss.f)(this.view.state),
                    as = ss.map((ss => ({
                      clientID: ss.clientID,
                      changes: ss.changes.toJSON()
                    }))),
                    Ys = JSON.stringify(as);
                  Ys.length <= Us.j ? Ks.gameBridge.send("sendCodeCollab", {
                    YY: Us.d.Push,
                    bY: bs,
                    gY: qs,
                    zY: Ys
                  }) : (0, ks.postJsonWithMetricsCookiesAndJsonResponse)(`${Ps.gsUrl}/code/collab-push`, ns.q["collab-push"].toBuffer({
                    gameNameWithVariation: Ps.gameNameWithVariation,
                    lobbyName: Ps.lobbyName,
                    docKey: bs,
                    version: qs,
                    updates: Ys
                  }), {
                    retries: 0
                  }).catch((ss => {
                    console.error("[CodeCollab] HTTP push failed", ss)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ss = (0, Ss.f)(this.view.state);
                  (0, ks.postJsonWithMetricsCookiesAndJsonResponse)(`${Ps.gsUrl}/code/collab-pull`, ns.q["collab-pull"].toBuffer({
                    gameNameWithVariation: Ps.gameNameWithVariation,
                    lobbyName: Ps.lobbyName,
                    docKey: bs,
                    fromVersion: ss
                  }), {
                    retries: 1
                  }).then((ss => {
                    this.destroyed || (ss.fullDoc ? Is.l.ez("codeCollabRejoin", {
                      docKey: bs,
                      doc: ss.fullDoc,
                      version: ss.version
                    }) : this.applyUpdates(ss.updates))
                  })).catch((ss => {
                    console.error("[CodeCollab] Pull failed", ss)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ss = Date.now();
                  if (ss - this.lastCursorSent < Ls) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Ls)));
                  this.lastCursorSent = ss;
                  const Ms = this.view.state.selection.main;
                  Ks.gameBridge.send("sendCodeCollab", {
                    YY: Us.d.Cursor,
                    bY: bs,
                    BY: Ms.anchor,
                    OY: Ms.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Is.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Ss.d)({
              startVersion: ss,
              clientID: Ms
            }), gs]
          }(XM, dM, vs.docKey, vs.httpConfig, (ss => {
            var Ms;
            null === (Ms = BM.current) || void 0 === Ms || Ms.call(BM, ss)
          }), ds));
          const ss = function(ss, Ms) {
            const qs = (0, Us.y)(ss);
            return {
              extensions: [us],
              connect(ss) {
                if (Ms) {
                  const qs = Ms.map((ss => ys.of({
                    playerId: ss.playerId,
                    playerName: ss.playerName,
                    colour: ss.colour,
                    anchor: ss.anchor,
                    head: ss.head,
                    lastMoved: Date.now()
                  })));
                  qs.length > 0 && ss.dispatch({
                    effects: qs
                  })
                }
                const Ps = Is.l.subscribe("codeCollab", (Ms => {
                    if (Ms.docKey === qs)
                      if (Ms.type === Us.h.RemoteCursor) ss.dispatch({
                        effects: ys.of({
                          playerId: Ms.playerId,
                          playerName: Ms.playerName,
                          colour: Ms.colour,
                          anchor: Ms.anchor,
                          head: Ms.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Ms.type === Us.h.Presence) {
                      const qs = JSON.parse(Ms.peers),
                        Ps = new Set(qs.map((ss => ss.playerId))),
                        as = ss.state.field(us),
                        Ys = [];
                      for (const [ss] of as.cursors) Ps.has(ss) || Ys.push(Cs.of(ss));
                      Ys.length > 0 && ss.dispatch({
                        effects: Ys
                      })
                    }
                  })),
                  as = setInterval((() => {
                    ss.dom.isConnected ? ss.dispatch({
                      effects: es.of(Date.now())
                    }) : clearInterval(as)
                  }), Rs);
                return () => {
                  Is.l.unsubscribe(Ps), clearInterval(as)
                }
              }
            }
          }(vs.docKey, vs.existingCursors);
          gs.push(...ss.extensions), ZM.current = ss.connect
        } else ZM.current = null;
        return gs
      }), [Ms, FM, hs, XM, dM, HM, ms, MM, qM, ds, gM, vM]);
      if (!FM || !Vs && !MM) return (0, KM.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, KM.jsx)(ts.c, {})
      });
      const xM = MM ? `plugin-${MM}-${null!==qM&&void 0!==qM?qM:"index.ts"}` : Vs ? `collab-${Vs.clientID}` : `local-${Ms}`;
      return (0, KM.jsx)(Ys.s, {
        value: MM ? null !== aM && void 0 !== aM ? aM : "" : qs,
        onChange: gs,
        extensions: kM,
        className: "CodeEditorContent",
        theme: Ns ? DM : "dark",
        editable: ds && !MM,
        basicSetup: wM,
        onCreateEditor: ss => {
          var Ms;
          OM.current = ss, iM.current = null !== (Ms = null === Vs || void 0 === Vs ? void 0 : Vs.clientID) && void 0 !== Ms ? Ms : null, IM(ss), GM.current && GM.current(), ZM.current && (GM.current = ZM.current(ss))
        }
      }, xM)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);