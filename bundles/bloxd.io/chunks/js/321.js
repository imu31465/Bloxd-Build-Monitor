export const id = 321;
export const ids = [321];
export const modules = {
  53250: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Ft
    });
    var bf = If(53256),
      ef = If(53297),
      Lf = If(53304),
      nf = If(77),
      Ef = If(88),
      af = If(53321),
      df = If(53323),
      sf = If(6929),
      Df = If(53332),
      zf = If(2373),
      uf = If(53340),
      Xf = If(53353),
      of = If.n(Xf),
      Cf = If(53311),
      wf = If(53317),
      Uf = If(1776),
      Jf = If(40662),
      rf = If(755),
      Tf = If(3950),
      Of = If(39695),
      kf = If(1761),
      Kf = If(730),
      lf = If(1425),
      Bf = If(53411),
      Qf = If(53258),
      Yf = If(53267),
      Af = If(2412),
      Sf = If(3149),
      Vf = If(28),
      jf = If(1303);
    const Rf = 1e4,
      Pf = 250,
      yf = 250;
    var mf = If(53282);
    const hf = 50,
      vf = 100;
    const Nf = 2e3,
      Gf = Qf.F.define(),
      Zf = Qf.F.define(),
      xf = Qf.F.define();
    class Mf extends Yf.n {
      constructor(ff, tf, If) {
        super(), this.colour = ff, this.playerName = tf, this.showName = If
      }
      toDOM() {
        const ff = document.createElement("span");
        ff.className = "cm-remote-cursor-wrapper", ff.style.borderLeftColor = this.colour;
        const tf = document.createElement("span");
        if (tf.className = "cm-remote-cursor", tf.style.borderLeftColor = this.colour, ff.appendChild(tf), this.showName) {
          const tf = document.createElement("span");
          tf.className = "cm-remote-cursor-name", tf.style.backgroundColor = this.colour, tf.textContent = this.playerName, ff.appendChild(tf)
        }
        return ff
      }
      eq(ff) {
        return this.colour === ff.colour && this.playerName === ff.playerName && this.showName === ff.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Wf(ff, tf) {
      const If = [],
        bf = [];
      for (const [, nf] of ff) {
        const ff = tf - nf.lastMoved < Nf;
        if (If.push({
            pos: nf.head,
            decoration: Yf.b.widget({
              widget: new Mf(nf.colour, nf.playerName, ff),
              side: 1
            })
          }), nf.anchor !== nf.head) {
          const ff = Math.min(nf.anchor, nf.head),
            tf = Math.max(nf.anchor, nf.head);
          bf.push({
            from: ff,
            to: tf,
            decoration: Yf.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${nf.colour}33`
              }
            })
          })
        }
      }
      const ef = new Qf.u,
        Lf = [];
      for (const nf of If) Lf.push({
        bias: 1,
        deco: nf.decoration,
        from: nf.pos,
        to: nf.pos
      });
      for (const nf of bf) Lf.push({
        bias: 0,
        deco: nf.decoration,
        from: nf.from,
        to: nf.to
      });
      Lf.sort(((ff, tf) => ff.from - tf.from || ff.deco.startSide - tf.deco.startSide || ff.bias - tf.bias));
      for (const nf of Lf) ef.add(nf.from, nf.to, nf.deco);
      return ef.finish()
    }
    const qf = Qf.G.define({
      create: () => ({
        cursors: new Map,
        nb: Yf.b.none
      }),
      update(ff, tf) {
        let If = ff.cursors,
          bf = !1;
        if (tf.docChanged) {
          const ff = new Map;
          for (const [bf, ef] of If) ff.set(bf, {
            ...ef,
            anchor: tf.changes.mapPos(ef.anchor, 1),
            head: tf.changes.mapPos(ef.head, 1)
          });
          If = ff, bf = !0
        }
        for (const ef of tf.effects)
          if (ef.is(Gf)) {
            if (!Number.isInteger(ef.value.anchor) || !Number.isInteger(ef.value.head)) {
              console.warn(`Code Editor: ignored player ${ef.value.playerId}'s cursor at ${ef.value.anchor}-${ef.value.head}`);
              continue
            }
            const Lf = tf.state.doc.length,
              nf = {
                ...ef.value,
                anchor: Math.min(ef.value.anchor, Lf),
                head: Math.min(ef.value.head, Lf)
              };
            If === ff.cursors && (If = new Map(If)), If.set(nf.playerId, nf), bf = !0
          } else ef.is(Zf) ? If.has(ef.value) && (If === ff.cursors && (If = new Map(If)), If.delete(ef.value), bf = !0) : ef.is(xf) && (bf = !0);
        return bf ? {
          cursors: If,
          nb: Wf(If, Date.now())
        } : ff
      },
      provide: ff => Yf.f.nb.from(ff, (ff => ff.nb))
    });
    const gf = Qf.F.define(),
      pf = Yf.b.mark({
        class: "CodeInsertFlash"
      }),
      Ff = Qf.G.define({
        create: () => Yf.b.none,
        update(ff, tf) {
          let If = ff.map(tf.changes);
          for (const bf of tf.effects) bf.is(gf) && (If = bf.value ? Yf.b.set(pf.range(bf.value.from, bf.value.to)) : Yf.b.none);
          return If
        },
        provide: ff => Yf.f.nb.from(ff)
      }),
      Hf = Qf.G.define({
        create: () => !1,
        update: (ff, tf) => ff || void 0 !== tf.annotation(Qf.N.userEvent) && !tf.annotation(Qf.N.remote)
      }),
      ft = [Ff, Hf];

    function tt(ff) {
      return ff.field(Hf)
    }
    const It = 3e4;

    function bt(ff, tf) {
      const If = (0, nf.useRef)(null);
      (0, nf.useEffect)((() => {
        var ff;
        (null === (ff = If.current) || void 0 === ff ? void 0 : ff.path) !== tf && (If.current = null)
      }), [tf]);
      const bf = ff => {
        var bf;
        const ef = If.current;
        if (null === ff || void 0 === ff || !ff.dom.isConnected || !ef || ef.path !== tf) return;
        If.current = null;
        const {
          ls: nf
        } = ef;
        if (nf && null !== nf.text && performance.now() - nf.at < It) {
          const tf = function(ff, tf) {
            if (ff === tf) return null;
            const If = Math.min(ff.length, tf.length);
            let bf = 0;
            for (; bf < If && ff[bf] === tf[bf];) bf++;
            let ef = 0;
            for (; ef < If - bf && ff[ff.length - 1 - ef] === tf[tf.length - 1 - ef];) ef++;
            return {
              from: bf,
              to: ff.length - ef,
              insert: tf.slice(bf, tf.length - ef)
            }
          }(ff.state.doc.toString(), nf.text);
          null !== tf && ff.dispatch({
            changes: tf,
            userEvent: nf.placed ? "input" : void 0
          })
        }
        const {
          doc: Ef
        } = ff.state, af = Ef.line(Math.min(Math.max(ef.line, 1), Ef.lines)), df = af.from + Math.min(null !== (bf = ef.column) && void 0 !== bf ? bf : 0, af.length);
        ff.dispatch({
          selection: {
            anchor: df
          },
          effects: Lf.b.scrollIntoView(df, {
            y: "center"
          }),
          userEvent: null !== nf && void 0 !== nf && nf.placed ? "select" : void 0
        }), !1 !== (null === nf || void 0 === nf ? void 0 : nf.focused) && ff.focus()
      };
      return (0, kf.e)("CodeEditorGoToLine", (tf => {
        If.current = tf, bf(ff.current)
      })), (0, kf.e)("CodeEditorKeepEdits", (() => {
        const bf = ff.current;
        if (null === bf || !bf.dom.isConnected || null === tf) return;
        const {
          doc: ef,
          selection: Lf
        } = bf.state, {
          head: nf
        } = Lf.main, Ef = ef.lineAt(nf), af = {
          text: (0, Bf.m)(bf.state).length > 0 ? ef.toString() : null,
          at: performance.now(),
          focused: bf.hasFocus,
          placed: tt(bf.state)
        };
        If.current = {
          path: tf,
          line: Ef.number,
          column: nf - Ef.from,
          ls: af
        }
      })), ff => {
        var ef;
        const Lf = If.current;
        !1 === (null === Lf || void 0 === Lf || null === (ef = Lf.ls) || void 0 === ef ? void 0 : ef.focused) && Lf.path === tf || ff.focus(), bf(ff)
      }
    }
    var et = If(4856),
      Lt = If(1379);

    function nt(ff, tf) {
      const {
        t: If
      } = (0, Lt.B)();
      (0, kf.e)("CodeEditorInsertText", (bf => {
        let {
          text: ef,
          focus: Lf
        } = bf;
        const nf = ff.current,
          Ef = null !== nf && void 0 !== nf && nf.dom.isConnected ? function(ff, tf) {
            if (!tt(ff)) return null;
            const {
              from: If,
              to: bf
            } = ff.selection.main, ef = If + tf.length;
            return {
              changes: {
                from: If,
                to: bf,
                insert: tf
              },
              selection: {
                anchor: ef
              },
              effects: [Yf.f.scrollIntoView(ef, {
                y: "center"
              }), gf.of({
                from: If,
                to: ef
              })],
              userEvent: "input"
            }
          }(nf.state, ef) : null;
        null !== nf && null !== Ef ? (nf.dispatch(Ef), Lf && nf.focus(), setTimeout((() => {
          nf.dom.isConnected && nf.dispatch({
            effects: gf.of(null)
          })
        }), 1500)) : (0, et.f)(ef).then((() => {
          tf({
            message: If("codeEditorWorld:pickCopied", {
              coords: ef
            }),
            type: "success"
          })
        }), (ff => {
          console.error("Pick could not copy the coordinates", ff), tf({
            message: If("codeEditorWorld:pickPlaceCursor", {
              coords: ef
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Et = If(53290);
    const dt = "#e45649",
      ct = "#383a42",
      st = "#696c77",
      Dt = "#986801",
      zt = "#e5e5e6",
      ut = "#fafafa",
      Xt = "#eaeaeb",
      ot = "#526fff",
      Ct = Yf.f.theme({
        "&": {
          color: ct,
          backgroundColor: ut
        },
        ".cm-content": {
          caretColor: ot
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: ot
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: ct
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
          backgroundColor: ut,
          color: st,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: zt
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Xt
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Xt,
          borderBottomColor: Xt
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: zt,
            color: ct
          }
        }
      }, {
        dark: !1
      }),
      wt = mf.e.define([{
        tag: Et.l.keyword,
        color: "#a626a4"
      }, {
        tag: [Et.l.name, Et.l.deleted, Et.l.character, Et.l.propertyName, Et.l.macroName],
        color: dt
      }, {
        tag: [Et.l.function(Et.l.variableName), Et.l.labelName],
        color: "#4078f2"
      }, {
        tag: [Et.l.color, Et.l.constant(Et.l.name), Et.l.standard(Et.l.name)],
        color: Dt
      }, {
        tag: [Et.l.definition(Et.l.name), Et.l.separator],
        color: ct
      }, {
        tag: [Et.l.typeName, Et.l.className, Et.l.number, Et.l.changed, Et.l.annotation, Et.l.modifier, Et.l.self, Et.l.namespace],
        color: "#c18401"
      }, {
        tag: [Et.l.operator, Et.l.operatorKeyword, Et.l.url, Et.l.escape, Et.l.regexp, Et.l.link, Et.l.special(Et.l.string)],
        color: "#0184bc"
      }, {
        tag: [Et.l.meta, Et.l.comment],
        color: st
      }, {
        tag: Et.l.strong,
        fontWeight: "bold"
      }, {
        tag: Et.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Et.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Et.l.link,
        color: st,
        textDecoration: "underline"
      }, {
        tag: Et.l.heading,
        fontWeight: "bold",
        color: dt
      }, {
        tag: [Et.l.atom, Et.l.bool, Et.l.special(Et.l.variableName)],
        color: Dt
      }, {
        tag: [Et.l.processingInstruction, Et.l.string, Et.l.inserted],
        color: "#50a14f"
      }, {
        tag: Et.l.invalid,
        color: "#000000"
      }]),
      Ut = [Ct, (0, mf.kb)(wt)];
    var Jt = If(40739),
      rt = If(53419);
    const Tt = Lf.e.define(),
      Ot = Lf.g.define({
        create: () => !1,
        update(ff, tf) {
          for (const If of tf.effects) If.is(Tt) && (ff = If.value);
          return ff
        }
      }),
      kt = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Kt(ff, tf) {
      return [Ot, Lf.h.fromClass(class {
        constructor(ff) {
          this.view = ff, this.onDown = ff => {
            const tf = ff.target instanceof Element && null !== ff.target.closest(".cm-tooltip");
            0 !== ff.button || tf || this.view.state.field(Ot) || this.view.dispatch({
              effects: Tt.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ot) && this.view.dispatch({
              effects: Tt.of(!1)
            })
          }, ff.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Lf.k.compute(["selection", Ot], (If => function(ff, tf, If) {
        const bf = ff.selection.main;
        return bf.empty || ff.field(Ot) || ff.sliceDoc(bf.from, bf.to).trim().length < 2 ? null : {
          pos: bf.from,
          above: !0,
          create: ff => {
            const bf = document.createElement("div");
            bf.className = "CodeSelectionActions", bf.setAttribute("role", "toolbar"), bf.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: ef,
                label: Lf
              }
              of kt) {
              if (!If && "explain" !== ef) continue;
              const nf = document.createElement("button");
              nf.type = "button", nf.textContent = Lf, "change" !== ef && (nf.title = rt.c, nf.dataset.asksAi = "true"), nf.addEventListener("mousedown", (ff => {
                ff.preventDefault()
              })), nf.addEventListener("click", (() => {
                const If = ff.state.selection.main;
                if (If.empty) return;
                const bf = {
                  action: ef,
                  path: tf,
                  fromLine: ff.state.doc.lineAt(If.from).number,
                  toLine: ff.state.doc.lineAt(If.to > If.from && ff.state.doc.lineAt(If.to).from === If.to ? If.to - 1 : If.to).number,
                  text: ff.state.sliceDoc(If.from, If.to)
                };
                Vf.f.Os("WorldCodeAiSelection", bf), ff.dispatch({
                  selection: {
                    anchor: If.to
                  }
                })
              })), bf.appendChild(nf)
            }
            return {
              dom: bf
            }
          }
        }
      }(If, ff, tf)))]
    }

    function lt(ff, tf, If) {
      const bf = If || "\n",
        ef = ff.getSourceFile(tf);
      (null === ef || void 0 === ef ? void 0 : ef.text) !== bf && (ef && ff.deleteFile(tf), ff.createFile(tf, bf))
    }
    const Bt = new WeakMap;

    function Qt(ff, tf) {
      let If;
      const bf = new Map;
      return ef => {
        var Lf, nf, Ef;
        null === (Lf = If) || void 0 === Lf || Lf.disconnect(), If = new At;
        const af = If.whenVisible,
          df = ff.languageService.getCompletionsAtPosition(tf, ef.pos, {}),
          sf = ff.getSourceFile(tf);
        if (!df) return {
          from: ef.pos,
          options: []
        };
        let Df = null !== (nf = null === (Ef = df.optionalReplacementSpan) || void 0 === Ef ? void 0 : Ef.start) && void 0 !== nf ? nf : ef.pos;
        if (!df.optionalReplacementSpan) {
          const ff = ef.state.doc.sliceString(0, ef.pos);
          for (; Df > 0 && /[\w$]/.test(ff[Df - 1]);) Df--
        }
        const zf = df.entries.filter((ff => ff.kind !== of().ScriptElementKind.warning));
        return {
          from: Df,
          options: zf.map((If => {
            var Lf, nf, Ef, df;
            const zf = null !== (Lf = null === (nf = If.replacementSpan) || void 0 === nf ? void 0 : nf.start) && void 0 !== Lf ? Lf : Df,
              uf = If.replacementSpan ? If.replacementSpan.start + If.replacementSpan.length : ef.pos,
              Xf = null !== (Ef = If.insertText) && void 0 !== Ef ? Ef : If.name;
            let Cf;
            const wf = () => (Cf || ff.getSourceFile(tf) !== sf || (Cf = ff.languageService.getCompletionEntryDetails(tf, ef.pos, If.name, {}, If.source, {}, If.data)), Cf),
              Uf = {
                label: If.name,
                info: () => {
                  var ff;
                  const tf = of().displayPartsToString(null === (ff = wf()) || void 0 === ff ? void 0 : ff.documentation);
                  return tf ? document.createTextNode(tf) : null
                },
                apply: ff => {
                  ff.dispatch({
                    changes: {
                      from: zf,
                      to: uf,
                      insert: Xf
                    },
                    selection: {
                      anchor: zf + Xf.length
                    }
                  })
                }
              };
            return Bt.set(Uf, {
              details: wf,
              whenVisible: af,
              knownType: bf,
              typeKey: `${If.name}\0${null!==(df=If.source)&&void 0!==df?df:""}`
            }), Uf
          }))
        }
      }
    }
    const Yt = {
      position: 80,
      render(ff) {
        const tf = Bt.get(ff);
        if (!tf) return null;
        const If = document.createElement("span");
        return If.className = "cm-completionDetail", If.textContent = tf.knownType.get(tf.typeKey) || "\xa0", tf.whenVisible(If, (() => {
          const ff = tf.details();
          if (ff) {
            const bf = of().displayPartsToString(ff.displayParts);
            tf.knownType.set(tf.typeKey, bf), If.textContent = bf || "\xa0"
          }
        })), If
      }
    };
    class At {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ff => {
          for (const bf of ff) {
            var tf, If;
            if (bf.isIntersecting) null === (tf = this.observer) || void 0 === tf || tf.unobserve(bf.target), null === (If = this.callbacks.get(bf.target)) || void 0 === If || If()
          }
        })), this.whenVisible = (ff, tf) => {
          this.observer ? (this.callbacks.set(ff, tf), this.observer.observe(ff)) : tf()
        }
      }
      disconnect() {
        var ff;
        null === (ff = this.observer) || void 0 === ff || ff.disconnect()
      }
    }
    var St = If(1474);
    const Vt = new Set(["(", "{", "[", "<"]),
      jt = new Set([")", "}", "]", ">"]),
      Rt = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Pt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function If(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = [];
        for (const ef of ff) {
          let ff;
          ff = "punctuation" === ef.kind ? Rt.text : "parameterName" === ef.kind ? Rt.parameterName : tf, bf.push({
            str: ef.text,
            style: {
              color: ff,
              opacity: If ? .5 : void 0
            }
          })
        }
        return bf
      }
      const bf = [];
      if (bf.push(...If(ff.prefixDisplayParts, Rt.text)), ff.parameters.length > 0) {
        bf.push("\n");
        for (let ef = 0; ef < ff.parameters.length; ef++) {
          const Lf = ff.parameters[ef];
          bf.push("\t"), bf.push(...If(Lf.displayParts, Rt.parameter, null !== tf && ef !== tf)), bf.push("\n")
        }
      }
      return bf.push(...If(ff.suffixDisplayParts, Rt.suffix)), ff.documentation && (bf.push("\n\n"), bf.push(...If(ff.documentation, Rt.docs))), bf
    }
    var yt = function(ff) {
      return ff[ff.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ff[ff.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ff
    }(yt || {});
    const mt = new Set([yt.DuplicateIdentifier]),
      ht = new Set([yt.VariableDefinedElsewhere]),
      vt = new Set([]),
      Nt = "/index.js";

    function Gt(ff) {
      return "/" + ff
    }

    function Zt(ff) {
      return !!ff && ((0, Tf.o)(ff) || (0, Tf.m)(ff))
    }

    function xt(ff, tf, If) {
      return () => {
        let bf = [...tf.languageService.getSemanticDiagnostics(If), ...tf.languageService.getSyntacticDiagnostics(If)];
        return bf = bf.filter((ff => !(0, Kf.D)(ff.start) && !(0, Kf.D)(ff.length) && !mt.has(ff.code))), ff || (bf = bf.filter((ff => !ht.has(ff.code)))), bf.map((ff => ({
          from: ff.start,
          to: ff.start + ff.length,
          message: "string" === typeof ff.messageText ? ff.messageText : ff.messageText.messageText,
          severity: vt.has(ff.code) ? "warning" : "error"
        })))
      }
    }

    function it(ff) {
      return tf => {
        const If = document.createElement("div");
        If.className = "CodeEditorTooltip";
        let bf = !1;
        return queueMicrotask((() => {
          bf || (Ef.render((0, St.jsx)(zf.d, {
            text: ff
          }), If), tf.requestMeasure())
        })), {
          dom: If,
          destroy() {
            bf = !0, queueMicrotask((() => {
              Ef.unmountComponentAtNode(If)
            }))
          }
        }
      }
    }

    function Mt(ff, tf, If) {
      return bf => {
        var ef;
        if (!tf) return [];
        const Lf = null === (ef = bf.selection.zD[0]) || void 0 === ef ? void 0 : ef.head;
        if (void 0 === Lf) return [];
        const nf = ff.languageService.getSignatureHelpItems(If, Lf, {});
        if (!nf || !nf.items.length) return [];
        const Ef = nf.applicableSpan.start - nf.items[0].prefixDisplayParts.map((ff => ff.text)).join("").length,
          af = nf.applicableSpan.start,
          df = bf.doc.lineAt(Lf),
          sf = df.from,
          Df = Math.min(df.to, Lf);
        let zf, uf;
        return Ef < sf ? (zf = sf, uf = Df) : (zf = Ef, uf = af), [{
          pos: zf,
          end: uf,
          above: !1,
          create: it(Pt(nf.items[0], nf.argumentIndex))
        }]
      }
    }

    function Wt(ff, tf) {
      return (If, bf, ef) => {
        const Lf = ff.languageService.getQuickInfoAtPosition(tf, bf);
        if (!Lf) return [];
        const nf = Lf.textSpan.start,
          Ef = Lf.textSpan.start + Lf.textSpan.length;
        if (bf < nf || bf >= Ef) return [];
        if (Lf.kind === of().ScriptElementKind.memberFunctionElement || Lf.kind === of().ScriptElementKind.variableElement && "declare" === Lf.kindModifiers) {
          const ff = Lf.displayParts.findIndex((ff => "space" === ff.kind)); - 1 !== ff && (Lf.displayParts = Lf.displayParts.slice(ff));
          const tf = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            If = Lf.displayParts.findIndex((ff => "punctuation" === ff.kind && "(" === ff.text)); - 1 !== If && (tf.prefixDisplayParts = Lf.displayParts.slice(0, If + 1), Lf.displayParts = Lf.displayParts.slice(If + 1));
          const bf = Lf.displayParts.findLastIndex((ff => "punctuation" === ff.kind && ")" === ff.text)); - 1 !== bf && (tf.suffixDisplayParts = Lf.displayParts.slice(bf), Lf.displayParts = Lf.displayParts.slice(0, bf));
          let ef = 0,
            af = [];
          for (const nf of Lf.displayParts)
            if (Vt.has(nf.text) ? ef++ : jt.has(nf.text) && ef--, "lineBreak" !== nf.kind) {
              if ("space" === nf.kind) {
                if (0 === af.length) continue;
                af.push({
                  kind: "space",
                  text: " "
                })
              } else af.push(nf);
              0 === ef && "," === nf.text && (tf.parameters.push({
                displayParts: af
              }), af = [])
            } return af.length > 0 && tf.parameters.push({
            displayParts: af
          }), tf.documentation = Lf.documentation, [{
            pos: nf,
            end: Ef,
            above: !0,
            create: it(Pt(tf))
          }]
        }
        const af = [];
        for (const ff of Lf.displayParts) af.push({
          str: ff.text,
          style: {
            color: Rt.text
          }
        });
        if (Lf.documentation) {
          af.push("\n\n");
          for (const ff of Lf.documentation) af.push({
            str: ff.text,
            style: {
              color: Rt.docs
            }
          })
        }
        return [{
          pos: nf,
          end: Ef,
          above: !0,
          create: it(af)
        }]
      }
    }
    const qt = {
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
      semicolons: of().SemicolonPreference.Insert
    };
    const gt = Lf.e.define(),
      pt = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Ft(ff) {
      let {
        isLobbyCode: tf,
        code: If,
        onChange: Ef,
        canEditCode: zf,
        setTemporaryMessage: Xf,
        close: Kf,
        showTooltips: Mf,
        lightMode: Wf,
        collabState: gf,
        onRemoteDocChange: pf,
        files: Ff,
        activePath: Hf,
        pluginName: tt,
        pluginFile: It,
        pluginSource: et,
        setActiveDocReplacer: Lt,
        showAiHints: Et,
        canAiChangeCode: dt = zf
      } = ff;
      const [ct, st] = (0, nf.useState)(null), Dt = null === gf || void 0 === gf ? void 0 : gf.version, zt = null === gf || void 0 === gf ? void 0 : gf.clientID, ut = (0, nf.useRef)({
        isLobbyCode: tf,
        files: Ff,
        code: If,
        activePath: Hf
      }), Xt = (0, nf.useRef)(pf);
      Xt.current = pf;
      const ot = (0, nf.useRef)(null),
        Ct = (0, nf.useRef)(gf);
      Ct.current = gf;
      const wt = (0, nf.useRef)(null),
        rt = (0, nf.useRef)(null),
        Tt = (0, nf.useRef)(null),
        Ot = (0, nf.useRef)(Kf);
      Ot.current = Kf;
      const kt = (0, nf.useRef)(If);
      kt.current = If;
      const Bt = (0, nf.useRef)(et);
      Bt.current = et;
      const At = function(ff, tf, If, bf) {
        return If ? `/plugin-preview/${If}/${null!==bf&&void 0!==bf?bf:"index.ts"}` : ff ? Gt(null !== tf && void 0 !== tf ? tf : rf.f) : Nt
      }(tf, Hf, tt, It);
      (0, nf.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ff,
            files: tf,
            code: If,
            activePath: bf
          } = ut.current, ef = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: of().ModuleKind.ESNext,
            moduleResolution: of().ModuleResolutionKind.Bundler,
            target: of().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Jf.d).map((ff => [ff.specifier, [ff.typesVfsPath]])))
            }
          }, Lf = new Map, nf = [];
          if (ff) {
            const ff = null !== tf && void 0 !== tf ? tf : {
              [rf.f]: If || "\n"
            };
            for (const [tf, If] of Object.entries(ff)) {
              const ff = Gt(tf);
              Lf.set(ff, If || "\n"), nf.push(ff)
            }
            const ef = Gt(null !== bf && void 0 !== bf ? bf : rf.f);
            Lf.has(ef) ? Lf.set(ef, If || "\n") : (Lf.set(ef, If || "\n"), nf.push(ef)), Lf.set("/node_modules/@bloxd/index.d.ts", sf.default), nf.push("/node_modules/@bloxd/index.d.ts");
            for (const tf of Object.values(Jf.d)) {
              Lf.set(tf.typesVfsPath, tf.types), nf.push(tf.typesVfsPath);
              for (const [ff, If] of Object.entries(tf.files)) {
                const bf = `/plugin-preview/${tf.name}/${ff}`;
                Lf.set(bf, If || "\n"), nf.push(bf)
              }
            }
          } else Lf.set(Nt, If || "\n"), nf.push(Nt);
          Lf.set("/globals.d.ts", ff ? df.d : af.e), Lf.set("/lib.d.ts", Df.d), nf.push("/globals.d.ts", "/lib.d.ts");
          const Ef = uf.b(Lf),
            zf = uf.f(Ef, nf, of(), ef);
          st({
            Ws: zf,
            fsMap: Lf
          })
        }()
      }), []), (0, nf.useEffect)((() => {
        var ff, bf;
        if (!ct || !tf) return;
        const {
          Ws: ef,
          fsMap: Lf
        } = ct;
        if (function(ff, tf, If) {
            const bf = new Set;
            for (const [ef, Lf] of Object.entries(If)) {
              const If = Gt(ef);
              bf.add(If);
              const nf = Lf || "\n";
              tf.get(If) !== nf && (tf.set(If, nf), lt(ff, If, nf))
            }
            for (const ef of [...tf.keys()]) "/globals.d.ts" === ef || "/lib.d.ts" === ef || ef.startsWith("/node_modules/") || ef.startsWith("/plugin-preview/") || bf.has(ef) || (tf.delete(ef), ff.getSourceFile(ef) && ff.deleteFile(ef))
          }(ef, Lf, null !== Ff && void 0 !== Ff ? Ff : {
            [rf.f]: If || "\n"
          }), tt) return void lt(ef, At, et || "\n");
        const nf = null !== (ff = null === (bf = ot.current) || void 0 === bf ? void 0 : bf.state.doc.toString()) && void 0 !== ff ? ff : If;
        lt(ef, At, nf || "\n")
      }), [Ff, Hf, ct, tt, et, At, If, tf]), (0, nf.useEffect)((() => {
        if (!ct) return;
        const {
          Ws: ff
        } = ct;
        lt(ff, At, (tt ? et : If) || "\n")
      }), [If, tt, et, At, ct]), (0, nf.useEffect)((() => () => {
        rt.current && (rt.current(), rt.current = null)
      }), []), (0, nf.useEffect)((() => (Lt(((ff, tf) => {
        if (tt) return !1;
        const If = ot.current,
          bf = Ct.current,
          ef = bf ? (0, Tf.u)(bf.docKey) : null;
        if (!If || !bf || wt.current !== bf.clientID || ff !== ef) return !1;
        const Lf = If.state.doc.toString();
        return Lf !== tf && If.dispatch({
          changes: {
            from: 0,
            to: Lf.length,
            insert: tf
          }
        }), !0
      })), () => {
        ot.current = null, wt.current = null, Lt(null)
      })), [Lt, tt]);
      const Vt = tf ? tt ? null : null !== Hf && void 0 !== Hf ? Hf : rf.f : Jt.b,
        jt = bt(ot, Vt);
      nt(ot, Xf), (0, kf.e)("FormatCode", (() => {
        if (!ct || !ot.current || tt) return;
        const {
          Ws: ff,
          fsMap: If
        } = ct, bf = ff.getSourceFile(At).getFullText();
        let ef = 0;
        if (tf && Ff)
          for (const [tf, Ef] of Object.entries(Ff)) tf !== (null !== Hf && void 0 !== Hf ? Hf : rf.f) && (ef += Ef.length);
        const Lf = function(ff, tf, If, bf, ef) {
          const Lf = ff.languageService.getFormattingEditsForDocument(bf, qt);
          if (!Lf.length) return lf.b.error("Code is already formatted.");
          Lf.sort(((ff, tf) => tf.span.start - ff.span.start));
          let nf = ff.getSourceFile(bf).getFullText();
          for (const Ef of Lf) nf = nf.slice(0, Ef.span.start) + Ef.ud + nf.slice(Ef.span.start + Ef.span.length);
          return nf !== (If ? (0, Of.m)(nf, ef) : (0, Of.k)(nf)) ? lf.b.error("Formatting the code will go beyond the character limit.") : lf.b.value(nf)
        }(ff, 0, tf, At, ef);
        if (Lf.isError()) return void Xf({
          message: Lf.asError().message,
          type: "warning"
        });
        const nf = Lf.getValue();
        nf && (ot.current.dispatch({
          changes: {
            from: 0,
            to: bf.length,
            insert: nf
          },
          selection: {
            anchor: nf.length
          }
        }), lt(ff, At, nf), Ef(nf))
      }));
      const Rt = (0, nf.useMemo)((() => {
        if (!ct) return [];
        const {
          Ws: ff,
          fsMap: If
        } = ct;
        ! function(ff, tf, If, bf) {
          if (ff.getSourceFile(If)) return;
          const ef = bf || "\n";
          tf.set(If, ef), ff.createFile(If, ef)
        }(ff, If, At, (tt ? Bt.current : kt.current) || "\n");
        const nf = tf && Zt(tt ? null !== It && void 0 !== It ? It : "index.ts" : Hf),
          Ef = [(0, ef.d)({
            jsx: !1,
            typescript: nf
          }), Lf.c.highest(Lf.b.domEventHandlers({
            keydown: ff => "Escape" === ff.key ? (Ot.current(), ff.stopPropagation(), !0) : (ff.stopPropagation(), !1)
          })), (0, bf.d)({
            override: [Qt(ff, At)],
            addToOptions: [Yt]
          }), Yf.k.fromClass(class {
            constructor(ff) {
              this.view = ff, this.timeout = null, this.scheduleParse()
            }
            update(ff) {
              (ff.docChanged || ff.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ff = this.view.viewport.to;
                (0, mf.lb)(this.view.state, ff) || (0, mf.O)(this.view, ff, hf) || this.scheduleParse()
              }), vf))
            }
          }), ...ft, Lf.b.lineWrapping, Lf.g.define({
            create: Mt(ff, Mf, At),
            update(tf, If) {
              const bf = If.effects.some((ff => ff.is(gt)));
              return If.docChanged || If.selection || bf ? (lt(ff, At, If.state.doc.toString()), Mt(ff, Mf, At)(If.state)) : tf
            },
            provide: ff => Lf.k.computeN([ff], (tf => tf.field(ff)))
          }), (0, Lf.j)(Wt(ff, At)), (0, wf.d)(xt(tf, ff, At)), Lf.h.fromClass(class {
            constructor(ff) {
              this.view = ff, this.searchPanel = null
            }
            update(ff) {
              const tf = ff.view.dom.querySelector(".cm-search");
              if (tf !== this.searchPanel) {
                if (this.searchPanel = tf, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ff => {
                  "Escape" === ff.key && (0, Cf.d)(this.view), ff.stopPropagation()
                }))
              }
            }
          })];
        Et && !tt && Ef.push(Kt(tf ? null !== Hf && void 0 !== Hf ? Hf : rf.f : Jt.b, dt));
        const af = Ct.current;
        if (af && !tt) {
          Ef.push(... function(ff, tf, If, bf, ef) {
            let Lf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const nf = (0, Tf.u)(If),
              Ef = Yf.k.fromClass(class {
                constructor(ff) {
                  this.view = ff, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Vf.f.subscribe("codeCollab", (ff => {
                    ff.docKey === nf && ff.type === Tf.f.Updates && (ff.updates ? this.applyUpdates(ff.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ff) {
                  const tf = JSON.parse(ff).map((ff => ({
                    clientID: ff.clientID,
                    changes: Qf.ChangeSet.fromJSON(ff.changes)
                  })));
                  tf.length > 0 && (this.view.dispatch((0, Bf.j)(this.view.state, tf)), ef && ef(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ff) {
                  Lf && (ff.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ff = (0, Bf.m)(this.view.state);
                  if (this.pushing || !ff.length) return;
                  const tf = Date.now() - this.lastPushTime;
                  if (tf < yf) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), yf - tf)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Rf);
                  const If = (0, Bf.i)(this.view.state),
                    ef = ff.map((ff => ({
                      clientID: ff.clientID,
                      changes: ff.changes.toJSON()
                    }))),
                    Lf = JSON.stringify(ef);
                  Lf.length <= Tf.h ? Af.gameBridge.send("sendCodeCollab", {
                    JI: Tf.c.Push,
                    rI: nf,
                    TI: If,
                    KI: Lf
                  }) : (0, jf.postJsonWithMetricsCookiesAndJsonResponse)(`${bf.gsUrl}/code/collab-push`, Sf.i["collab-push"].toBuffer({
                    gameNameWithVariation: bf.gameNameWithVariation,
                    lobbyName: bf.lobbyName,
                    docKey: nf,
                    version: If,
                    updates: Lf
                  }), {
                    retries: 0
                  }).catch((ff => {
                    console.error("[CodeCollab] HTTP push failed", ff)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ff = (0, Bf.i)(this.view.state);
                  (0, jf.postJsonWithMetricsCookiesAndJsonResponse)(`${bf.gsUrl}/code/collab-pull`, Sf.i["collab-pull"].toBuffer({
                    gameNameWithVariation: bf.gameNameWithVariation,
                    lobbyName: bf.lobbyName,
                    docKey: nf,
                    fromVersion: ff
                  }), {
                    retries: 1
                  }).then((ff => {
                    this.destroyed || (ff.fullDoc ? Vf.f.Os("codeCollabRejoin", {
                      docKey: nf,
                      doc: ff.fullDoc,
                      version: ff.version
                    }) : this.applyUpdates(ff.updates))
                  })).catch((ff => {
                    console.error("[CodeCollab] Pull failed", ff)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ff = Date.now();
                  if (ff - this.lastCursorSent < Pf) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Pf)));
                  this.lastCursorSent = ff;
                  const tf = this.view.state.selection.main;
                  Af.gameBridge.send("sendCodeCollab", {
                    JI: Tf.c.Cursor,
                    rI: nf,
                    YI: tf.anchor,
                    AI: tf.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Vf.f.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Bf.e)({
              startVersion: ff,
              clientID: tf
            }), Ef]
          }(Dt, zt, af.docKey, af.httpConfig, (ff => {
            var tf;
            null === (tf = Xt.current) || void 0 === tf || tf.call(Xt, ff)
          }), zf));
          const ff = function(ff, tf) {
            const If = (0, Tf.u)(ff);
            return {
              extensions: [qf],
              connect(ff) {
                if (tf) {
                  const If = tf.map((ff => Gf.of({
                    playerId: ff.playerId,
                    playerName: ff.playerName,
                    colour: ff.colour,
                    anchor: ff.anchor,
                    head: ff.head,
                    lastMoved: Date.now()
                  })));
                  If.length > 0 && ff.dispatch({
                    effects: If
                  })
                }
                const bf = Vf.f.subscribe("codeCollab", (tf => {
                    if (tf.docKey === If)
                      if (tf.type === Tf.f.RemoteCursor) ff.dispatch({
                        effects: Gf.of({
                          playerId: tf.playerId,
                          playerName: tf.playerName,
                          colour: tf.colour,
                          anchor: tf.anchor,
                          head: tf.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (tf.type === Tf.f.Presence) {
                      const If = JSON.parse(tf.peers),
                        bf = new Set(If.map((ff => ff.playerId))),
                        ef = ff.state.field(qf),
                        Lf = [];
                      for (const [ff] of ef.cursors) bf.has(ff) || Lf.push(Zf.of(ff));
                      Lf.length > 0 && ff.dispatch({
                        effects: Lf
                      })
                    }
                  })),
                  ef = setInterval((() => {
                    ff.dom.isConnected ? ff.dispatch({
                      effects: xf.of(Date.now())
                    }) : clearInterval(ef)
                  }), Nf);
                return () => {
                  Vf.f.unsubscribe(bf), clearInterval(ef)
                }
              }
            }
          }(af.docKey, af.existingCursors);
          Ef.push(...ff.extensions), Tt.current = ff.connect
        } else Tt.current = null;
        return Ef
      }), [tf, ct, Mf, Dt, zt, At, Hf, tt, It, zf, Et, dt]);
      if (!ct || !gf && !tt) return (0, St.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, St.jsx)(Uf.d, {})
      });
      const Pt = tt ? `plugin-${tt}-${null!==It&&void 0!==It?It:"index.ts"}` : gf ? `collab-${gf.clientID}` : `local-${tf}`;
      return (0, St.jsx)(Lf.i, {
        value: tt ? null !== et && void 0 !== et ? et : "" : If,
        onChange: Ef,
        extensions: Rt,
        className: "CodeEditorContent",
        theme: Wf ? Ut : "dark",
        editable: zf && !tt,
        basicSetup: pt,
        onCreateEditor: ff => {
          var tf;
          ot.current = ff, wt.current = null !== (tf = null === gf || void 0 === gf ? void 0 : gf.clientID) && void 0 !== tf ? tf : null, jt(ff), rt.current && rt.current(), Tt.current && (rt.current = Tt.current(ff))
        }
      }, Pt)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);