export const id = 646;
export const ids = [646];
export const modules = {
  56056: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => tj
    });
    var fs = xs(56058),
      Bs = xs(56099),
      Gs = xs(56107),
      Ys = xs(66),
      Xs = xs(88),
      rs = xs(56121),
      Es = xs(56124),
      qs = xs(6570),
      Ns = xs(56131),
      Ks = xs(2307),
      ws = xs(56139),
      Ls = xs(56160),
      Vs = xs.n(Ls),
      Fs = xs(56110),
      is = xs(56118),
      Os = xs(1787),
      ps = xs(40003),
      us = xs(776),
      gs = xs(3842),
      es = xs(39055),
      Rs = xs(1765),
      Ss = xs(744),
      bs = xs(1469),
      Ws = xs(56211),
      cs = xs(56060),
      Hs = xs(56069),
      vs = xs(2367),
      Us = xs(2912),
      Ts = xs(19),
      ys = xs(1339);
    const Zs = 1e4,
      Cs = 250,
      As = 250;
    var zs = xs(56088);
    const as = 50,
      ls = 100;
    const os = 2e3,
      ms = cs.F.define(),
      Is = cs.F.define(),
      Qs = cs.F.define();
    class ks extends Hs.p {
      constructor(ss, ds, xs) {
        super(), this.colour = ss, this.playerName = ds, this.showName = xs
      }
      toDOM() {
        const ss = document.createElement("span");
        ss.className = "cm-remote-cursor-wrapper", ss.style.borderLeftColor = this.colour;
        const ds = document.createElement("span");
        if (ds.className = "cm-remote-cursor", ds.style.borderLeftColor = this.colour, ss.appendChild(ds), this.showName) {
          const ds = document.createElement("span");
          ds.className = "cm-remote-cursor-name", ds.style.backgroundColor = this.colour, ds.textContent = this.playerName, ss.appendChild(ds)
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

    function Ps(ss, ds) {
      const xs = [],
        fs = [];
      for (const [, Ys] of ss) {
        const ss = ds - Ys.lastMoved < os;
        if (xs.push({
            pos: Ys.head,
            decoration: Hs.c.widget({
              widget: new ks(Ys.colour, Ys.playerName, ss),
              side: 1
            })
          }), Ys.anchor !== Ys.head) {
          const ss = Math.min(Ys.anchor, Ys.head),
            ds = Math.max(Ys.anchor, Ys.head);
          fs.push({
            from: ss,
            to: ds,
            decoration: Hs.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Ys.colour}33`
              }
            })
          })
        }
      }
      const Bs = new cs.x,
        Gs = [];
      for (const Ys of xs) Gs.push({
        bias: 1,
        deco: Ys.decoration,
        from: Ys.pos,
        to: Ys.pos
      });
      for (const Ys of fs) Gs.push({
        bias: 0,
        deco: Ys.decoration,
        from: Ys.from,
        to: Ys.to
      });
      Gs.sort(((ss, ds) => ss.from - ds.from || ss.deco.startSide - ds.deco.startSide || ss.bias - ds.bias));
      for (const Ys of Gs) Bs.add(Ys.from, Ys.to, Ys.deco);
      return Bs.finish()
    }
    const ns = cs.G.define({
      create: () => ({
        cursors: new Map,
        Wx: Hs.c.none
      }),
      update(ss, ds) {
        let xs = ss.cursors,
          fs = !1;
        if (ds.docChanged) {
          const ss = new Map;
          for (const [fs, Bs] of xs) ss.set(fs, {
            ...Bs,
            anchor: ds.changes.mapPos(Bs.anchor, 1),
            head: ds.changes.mapPos(Bs.head, 1)
          });
          xs = ss, fs = !0
        }
        for (const Bs of ds.effects)
          if (Bs.is(ms)) {
            if (!Number.isInteger(Bs.value.anchor) || !Number.isInteger(Bs.value.head)) {
              console.warn(`Code Editor: ignored player ${Bs.value.playerId}'s cursor at ${Bs.value.anchor}-${Bs.value.head}`);
              continue
            }
            const Gs = ds.state.doc.length,
              Ys = {
                ...Bs.value,
                anchor: Math.min(Bs.value.anchor, Gs),
                head: Math.min(Bs.value.head, Gs)
              };
            xs === ss.cursors && (xs = new Map(xs)), xs.set(Ys.playerId, Ys), fs = !0
          } else Bs.is(Is) ? xs.has(Bs.value) && (xs === ss.cursors && (xs = new Map(xs)), xs.delete(Bs.value), fs = !0) : Bs.is(Qs) && (fs = !0);
        return fs ? {
          cursors: xs,
          Wx: Ps(xs, Date.now())
        } : ss
      },
      provide: ss => Hs.j.Wx.from(ss, (ss => ss.Wx))
    });
    const Ms = cs.F.define(),
      ts = Hs.c.mark({
        class: "CodeInsertFlash"
      }),
      hs = cs.G.define({
        create: () => Hs.c.none,
        update(ss, ds) {
          let xs = ss.map(ds.changes);
          for (const fs of ds.effects) fs.is(Ms) && (xs = fs.value ? Hs.c.set(ts.range(fs.value.from, fs.value.to)) : Hs.c.none);
          return xs
        },
        provide: ss => Hs.j.Wx.from(ss)
      }),
      Ds = cs.G.define({
        create: () => !1,
        update: (ss, ds) => ss || void 0 !== ds.annotation(cs.J.userEvent) && !ds.annotation(cs.J.remote)
      }),
      sj = [hs, Ds];

    function jj(ss) {
      return ss.field(Ds)
    }
    const dj = 3e4;

    function xj(ss, ds) {
      const xs = (0, Ys.useRef)(null);
      (0, Ys.useEffect)((() => {
        var ss;
        (null === (ss = xs.current) || void 0 === ss ? void 0 : ss.path) !== ds && (xs.current = null)
      }), [ds]);
      const fs = ss => {
        var fs;
        const Bs = xs.current;
        if (null === ss || void 0 === ss || !ss.dom.isConnected || !Bs || Bs.path !== ds) return;
        xs.current = null;
        const {
          KE: Ys
        } = Bs;
        if (Ys && null !== Ys.text && performance.now() - Ys.at < dj) {
          const ds = function(ss, ds) {
            if (ss === ds) return null;
            const xs = Math.min(ss.length, ds.length);
            let fs = 0;
            for (; fs < xs && ss[fs] === ds[fs];) fs++;
            let Bs = 0;
            for (; Bs < xs - fs && ss[ss.length - 1 - Bs] === ds[ds.length - 1 - Bs];) Bs++;
            return {
              from: fs,
              to: ss.length - Bs,
              insert: ds.slice(fs, ds.length - Bs)
            }
          }(ss.state.doc.toString(), Ys.text);
          null !== ds && ss.dispatch({
            changes: ds,
            userEvent: Ys.placed ? "input" : void 0
          })
        }
        const {
          doc: Xs
        } = ss.state, rs = Xs.line(Math.min(Math.max(Bs.line, 1), Xs.lines)), Es = rs.from + Math.min(null !== (fs = Bs.column) && void 0 !== fs ? fs : 0, rs.length);
        ss.dispatch({
          selection: {
            anchor: Es
          },
          effects: Gs.d.scrollIntoView(Es, {
            y: "center"
          }),
          userEvent: null !== Ys && void 0 !== Ys && Ys.placed ? "select" : void 0
        }), !1 !== (null === Ys || void 0 === Ys ? void 0 : Ys.focused) && ss.focus()
      };
      return (0, Rs.e)("CodeEditorGoToLine", (ds => {
        xs.current = ds, fs(ss.current)
      })), (0, Rs.e)("CodeEditorKeepEdits", (() => {
        const fs = ss.current;
        if (null === fs || !fs.dom.isConnected || null === ds) return;
        const {
          doc: Bs,
          selection: Gs
        } = fs.state, {
          head: Ys
        } = Gs.main, Xs = Bs.lineAt(Ys), rs = {
          text: (0, Ws.m)(fs.state).length > 0 ? Bs.toString() : null,
          at: performance.now(),
          focused: fs.hasFocus,
          placed: jj(fs.state)
        };
        xs.current = {
          path: ds,
          line: Xs.number,
          column: Ys - Xs.from,
          KE: rs
        }
      })), ss => {
        var Bs;
        const Gs = xs.current;
        !1 === (null === Gs || void 0 === Gs || null === (Bs = Gs.KE) || void 0 === Bs ? void 0 : Bs.focused) && Gs.path === ds || ss.focus(), fs(ss)
      }
    }
    var fj = xs(5689),
      Jj = xs(1418);

    function Bj(ss, ds) {
      const {
        t: xs
      } = (0, Jj.I)();
      (0, Rs.e)("CodeEditorInsertText", (fs => {
        let {
          text: Bs,
          focus: Gs
        } = fs;
        const Ys = ss.current,
          Xs = null !== Ys && void 0 !== Ys && Ys.dom.isConnected ? function(ss, ds) {
            if (!jj(ss)) return null;
            const {
              from: xs,
              to: fs
            } = ss.selection.main, Bs = xs + ds.length;
            return {
              changes: {
                from: xs,
                to: fs,
                insert: ds
              },
              selection: {
                anchor: Bs
              },
              effects: [Hs.j.scrollIntoView(Bs, {
                y: "center"
              }), Ms.of({
                from: xs,
                to: Bs
              })],
              userEvent: "input"
            }
          }(Ys.state, Bs) : null;
        null !== Ys && null !== Xs ? (Ys.dispatch(Xs), Gs && Ys.focus(), setTimeout((() => {
          Ys.dom.isConnected && Ys.dispatch({
            effects: Ms.of(null)
          })
        }), 1500)) : (0, fj.e)(Bs).then((() => {
          ds({
            message: xs("codeEditorWorld:pickCopied", {
              coords: Bs
            }),
            type: "success"
          })
        }), (ss => {
          console.error("Pick could not copy the coordinates", ss), ds({
            message: xs("codeEditorWorld:pickPlaceCursor", {
              coords: Bs
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Gj = xs(56097);
    const Yj = "#e45649",
      Xj = "#383a42",
      rj = "#696c77",
      Ej = "#986801",
      qj = "#e5e5e6",
      Nj = "#fafafa",
      Kj = "#eaeaeb",
      wj = "#526fff",
      Lj = Hs.j.theme({
        "&": {
          color: Xj,
          backgroundColor: Nj
        },
        ".cm-content": {
          caretColor: wj
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: wj
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Xj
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
          backgroundColor: Nj,
          color: rj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: qj
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Kj
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Kj,
          borderBottomColor: Kj
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: qj,
            color: Xj
          }
        }
      }, {
        dark: !1
      }),
      Vj = zs.d.define([{
        tag: Gj.o.keyword,
        color: "#a626a4"
      }, {
        tag: [Gj.o.name, Gj.o.deleted, Gj.o.character, Gj.o.propertyName, Gj.o.macroName],
        color: Yj
      }, {
        tag: [Gj.o.function(Gj.o.variableName), Gj.o.labelName],
        color: "#4078f2"
      }, {
        tag: [Gj.o.color, Gj.o.constant(Gj.o.name), Gj.o.standard(Gj.o.name)],
        color: Ej
      }, {
        tag: [Gj.o.definition(Gj.o.name), Gj.o.separator],
        color: Xj
      }, {
        tag: [Gj.o.typeName, Gj.o.className, Gj.o.number, Gj.o.changed, Gj.o.annotation, Gj.o.modifier, Gj.o.self, Gj.o.namespace],
        color: "#c18401"
      }, {
        tag: [Gj.o.operator, Gj.o.operatorKeyword, Gj.o.url, Gj.o.escape, Gj.o.regexp, Gj.o.link, Gj.o.special(Gj.o.string)],
        color: "#0184bc"
      }, {
        tag: [Gj.o.meta, Gj.o.comment],
        color: rj
      }, {
        tag: Gj.o.strong,
        fontWeight: "bold"
      }, {
        tag: Gj.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: Gj.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Gj.o.link,
        color: rj,
        textDecoration: "underline"
      }, {
        tag: Gj.o.heading,
        fontWeight: "bold",
        color: Yj
      }, {
        tag: [Gj.o.atom, Gj.o.bool, Gj.o.special(Gj.o.variableName)],
        color: Ej
      }, {
        tag: [Gj.o.processingInstruction, Gj.o.string, Gj.o.inserted],
        color: "#50a14f"
      }, {
        tag: Gj.o.invalid,
        color: "#000000"
      }]),
      Fj = [Lj, (0, zs.jb)(Vj)];
    var ij = xs(40087),
      Oj = xs(56219);
    const pj = Gs.k.define(),
      uj = Gs.n.define({
        create: () => !1,
        update(ss, ds) {
          for (const xs of ds.effects) xs.is(pj) && (ss = xs.value);
          return ss
        }
      }),
      gj = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ej(ss, ds) {
      return [uj, Gs.r.fromClass(class {
        constructor(ss) {
          this.view = ss, this.onDown = ss => {
            const ds = ss.target instanceof Element && null !== ss.target.closest(".cm-tooltip");
            0 !== ss.button || ds || this.view.state.field(uj) || this.view.dispatch({
              effects: pj.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(uj) && this.view.dispatch({
              effects: pj.of(!1)
            })
          }, ss.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Gs.x.compute(["selection", uj], (xs => function(ss, ds, xs) {
        const fs = ss.selection.main;
        return fs.empty || ss.field(uj) || ss.sliceDoc(fs.from, fs.to).trim().length < 2 ? null : {
          pos: fs.from,
          above: !0,
          create: ss => {
            const fs = document.createElement("div");
            fs.className = "CodeSelectionActions", fs.setAttribute("role", "toolbar"), fs.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Bs,
                label: Gs
              }
              of gj) {
              if (!xs && "explain" !== Bs) continue;
              const Ys = document.createElement("button");
              Ys.type = "button", Ys.textContent = Gs, "change" !== Bs && (Ys.title = Oj.e, Ys.dataset.asksAi = "true"), Ys.addEventListener("mousedown", (ss => {
                ss.preventDefault()
              })), Ys.addEventListener("click", (() => {
                const xs = ss.state.selection.main;
                if (xs.empty) return;
                const fs = {
                  action: Bs,
                  path: ds,
                  fromLine: ss.state.doc.lineAt(xs.from).number,
                  toLine: ss.state.doc.lineAt(xs.to > xs.from && ss.state.doc.lineAt(xs.to).from === xs.to ? xs.to - 1 : xs.to).number,
                  text: ss.state.sliceDoc(xs.from, xs.to)
                };
                Ts.k.EE("WorldCodeAiSelection", fs), ss.dispatch({
                  selection: {
                    anchor: xs.to
                  }
                })
              })), fs.appendChild(Ys)
            }
            return {
              dom: fs
            }
          }
        }
      }(xs, ss, ds)))]
    }

    function Rj(ss, ds, xs) {
      const fs = xs || "\n",
        Bs = ss.getSourceFile(ds);
      (null === Bs || void 0 === Bs ? void 0 : Bs.text) !== fs && (Bs && ss.deleteFile(ds), ss.createFile(ds, fs))
    }
    const Sj = new WeakMap;

    function bj(ss, ds) {
      let xs;
      const fs = new Map;
      return Bs => {
        var Gs, Ys, Xs;
        null === (Gs = xs) || void 0 === Gs || Gs.disconnect(), xs = new cj;
        const rs = xs.whenVisible,
          Es = ss.languageService.getCompletionsAtPosition(ds, Bs.pos, {}),
          qs = ss.getSourceFile(ds);
        if (!Es) return {
          from: Bs.pos,
          options: []
        };
        let Ns = null !== (Ys = null === (Xs = Es.optionalReplacementSpan) || void 0 === Xs ? void 0 : Xs.start) && void 0 !== Ys ? Ys : Bs.pos;
        if (!Es.optionalReplacementSpan) {
          const ss = Bs.state.doc.sliceString(0, Bs.pos);
          for (; Ns > 0 && /[\w$]/.test(ss[Ns - 1]);) Ns--
        }
        const Ks = Es.entries.filter((ss => ss.kind !== Vs().ScriptElementKind.warning));
        return {
          from: Ns,
          options: Ks.map((xs => {
            var Gs, Ys, Xs, Es;
            const Ks = null !== (Gs = null === (Ys = xs.replacementSpan) || void 0 === Ys ? void 0 : Ys.start) && void 0 !== Gs ? Gs : Ns,
              ws = xs.replacementSpan ? xs.replacementSpan.start + xs.replacementSpan.length : Bs.pos,
              Ls = null !== (Xs = xs.insertText) && void 0 !== Xs ? Xs : xs.name;
            let Fs;
            const is = () => (Fs || ss.getSourceFile(ds) !== qs || (Fs = ss.languageService.getCompletionEntryDetails(ds, Bs.pos, xs.name, {}, xs.source, {}, xs.data)), Fs),
              Os = {
                label: xs.name,
                info: () => {
                  var ss;
                  const ds = Vs().displayPartsToString(null === (ss = is()) || void 0 === ss ? void 0 : ss.documentation);
                  return ds ? document.createTextNode(ds) : null
                },
                apply: ss => {
                  ss.dispatch({
                    changes: {
                      from: Ks,
                      to: ws,
                      insert: Ls
                    },
                    selection: {
                      anchor: Ks + Ls.length
                    }
                  })
                }
              };
            return Sj.set(Os, {
              details: is,
              whenVisible: rs,
              knownType: fs,
              typeKey: `${xs.name}\0${null!==(Es=xs.source)&&void 0!==Es?Es:""}`
            }), Os
          }))
        }
      }
    }
    const Wj = {
      position: 80,
      render(ss) {
        const ds = Sj.get(ss);
        if (!ds) return null;
        const xs = document.createElement("span");
        return xs.className = "cm-completionDetail", xs.textContent = ds.knownType.get(ds.typeKey) || "\xa0", ds.whenVisible(xs, (() => {
          const ss = ds.details();
          if (ss) {
            const fs = Vs().displayPartsToString(ss.displayParts);
            ds.knownType.set(ds.typeKey, fs), xs.textContent = fs || "\xa0"
          }
        })), xs
      }
    };
    class cj {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ss => {
          for (const fs of ss) {
            var ds, xs;
            if (fs.isIntersecting) null === (ds = this.observer) || void 0 === ds || ds.unobserve(fs.target), null === (xs = this.callbacks.get(fs.target)) || void 0 === xs || xs()
          }
        })), this.whenVisible = (ss, ds) => {
          this.observer ? (this.callbacks.set(ss, ds), this.observer.observe(ss)) : ds()
        }
      }
      disconnect() {
        var ss;
        null === (ss = this.observer) || void 0 === ss || ss.disconnect()
      }
    }
    var Hj = xs(1518);
    const vj = new Set(["(", "{", "[", "<"]),
      Uj = new Set([")", "}", "]", ">"]),
      Tj = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function yj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function xs(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = [];
        for (const Bs of ss) {
          let ss;
          ss = "punctuation" === Bs.kind ? Tj.text : "parameterName" === Bs.kind ? Tj.parameterName : ds, fs.push({
            str: Bs.text,
            style: {
              color: ss,
              opacity: xs ? .5 : void 0
            }
          })
        }
        return fs
      }
      const fs = [];
      if (fs.push(...xs(ss.prefixDisplayParts, Tj.text)), ss.parameters.length > 0) {
        fs.push("\n");
        for (let Bs = 0; Bs < ss.parameters.length; Bs++) {
          const Gs = ss.parameters[Bs];
          fs.push("\t"), fs.push(...xs(Gs.displayParts, Tj.parameter, null !== ds && Bs !== ds)), fs.push("\n")
        }
      }
      return fs.push(...xs(ss.suffixDisplayParts, Tj.suffix)), ss.documentation && (fs.push("\n\n"), fs.push(...xs(ss.documentation, Tj.docs))), fs
    }
    var Zj = function(ss) {
      return ss[ss.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ss[ss.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ss
    }(Zj || {});
    const Cj = new Set([Zj.DuplicateIdentifier]),
      Aj = new Set([Zj.VariableDefinedElsewhere]),
      zj = new Set([]),
      aj = "/index.js";

    function lj(ss) {
      return "/" + ss
    }

    function oj(ss) {
      return !!ss && ((0, gs.n)(ss) || (0, gs.j)(ss))
    }

    function mj(ss, ds, xs) {
      return () => {
        let fs = [...ds.languageService.getSemanticDiagnostics(xs), ...ds.languageService.getSyntacticDiagnostics(xs)];
        return fs = fs.filter((ss => !(0, Ss.P)(ss.start) && !(0, Ss.P)(ss.length) && !Cj.has(ss.code))), ss || (fs = fs.filter((ss => !Aj.has(ss.code)))), fs.map((ss => ({
          from: ss.start,
          to: ss.start + ss.length,
          message: "string" === typeof ss.messageText ? ss.messageText : ss.messageText.messageText,
          severity: zj.has(ss.code) ? "warning" : "error"
        })))
      }
    }

    function Ij(ss) {
      return ds => {
        const xs = document.createElement("div");
        xs.className = "CodeEditorTooltip";
        let fs = !1;
        return queueMicrotask((() => {
          fs || (Xs.render((0, Hj.jsx)(Ks.e, {
            text: ss
          }), xs), ds.requestMeasure())
        })), {
          dom: xs,
          destroy() {
            fs = !0, queueMicrotask((() => {
              Xs.unmountComponentAtNode(xs)
            }))
          }
        }
      }
    }

    function Qj(ss, ds, xs) {
      return fs => {
        var Bs;
        if (!ds) return [];
        const Gs = null === (Bs = fs.selection.pL[0]) || void 0 === Bs ? void 0 : Bs.head;
        if (void 0 === Gs) return [];
        const Ys = ss.languageService.getSignatureHelpItems(xs, Gs, {});
        if (!Ys || !Ys.items.length) return [];
        const Xs = Ys.applicableSpan.start - Ys.items[0].prefixDisplayParts.map((ss => ss.text)).join("").length,
          rs = Ys.applicableSpan.start,
          Es = fs.doc.lineAt(Gs),
          qs = Es.from,
          Ns = Math.min(Es.to, Gs);
        let Ks, ws;
        return Xs < qs ? (Ks = qs, ws = Ns) : (Ks = Xs, ws = rs), [{
          pos: Ks,
          end: ws,
          above: !1,
          create: Ij(yj(Ys.items[0], Ys.argumentIndex))
        }]
      }
    }

    function kj(ss, ds) {
      return (xs, fs, Bs) => {
        const Gs = ss.languageService.getQuickInfoAtPosition(ds, fs);
        if (!Gs) return [];
        const Ys = Gs.textSpan.start,
          Xs = Gs.textSpan.start + Gs.textSpan.length;
        if (fs < Ys || fs >= Xs) return [];
        if (Gs.kind === Vs().ScriptElementKind.memberFunctionElement || Gs.kind === Vs().ScriptElementKind.variableElement && "declare" === Gs.kindModifiers) {
          const ss = Gs.displayParts.findIndex((ss => "space" === ss.kind)); - 1 !== ss && (Gs.displayParts = Gs.displayParts.slice(ss));
          const ds = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            xs = Gs.displayParts.findIndex((ss => "punctuation" === ss.kind && "(" === ss.text)); - 1 !== xs && (ds.prefixDisplayParts = Gs.displayParts.slice(0, xs + 1), Gs.displayParts = Gs.displayParts.slice(xs + 1));
          const fs = Gs.displayParts.findLastIndex((ss => "punctuation" === ss.kind && ")" === ss.text)); - 1 !== fs && (ds.suffixDisplayParts = Gs.displayParts.slice(fs), Gs.displayParts = Gs.displayParts.slice(0, fs));
          let Bs = 0,
            rs = [];
          for (const Ys of Gs.displayParts)
            if (vj.has(Ys.text) ? Bs++ : Uj.has(Ys.text) && Bs--, "lineBreak" !== Ys.kind) {
              if ("space" === Ys.kind) {
                if (0 === rs.length) continue;
                rs.push({
                  kind: "space",
                  text: " "
                })
              } else rs.push(Ys);
              0 === Bs && "," === Ys.text && (ds.parameters.push({
                displayParts: rs
              }), rs = [])
            } return rs.length > 0 && ds.parameters.push({
            displayParts: rs
          }), ds.documentation = Gs.documentation, [{
            pos: Ys,
            end: Xs,
            above: !0,
            create: Ij(yj(ds))
          }]
        }
        const rs = [];
        for (const ss of Gs.displayParts) rs.push({
          str: ss.text,
          style: {
            color: Tj.text
          }
        });
        if (Gs.documentation) {
          rs.push("\n\n");
          for (const ss of Gs.documentation) rs.push({
            str: ss.text,
            style: {
              color: Tj.docs
            }
          })
        }
        return [{
          pos: Ys,
          end: Xs,
          above: !0,
          create: Ij(rs)
        }]
      }
    }
    const Pj = {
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
      semicolons: Vs().SemicolonPreference.Insert
    };
    const nj = Gs.k.define(),
      Mj = {
        lineNumbers: !0,
        tabSize: 4
      };

    function tj(ss) {
      let {
        isLobbyCode: ds,
        code: xs,
        onChange: Xs,
        canEditCode: Ks,
        setTemporaryMessage: Ls,
        close: Ss,
        showTooltips: ks,
        lightMode: Ps,
        collabState: Ms,
        onRemoteDocChange: ts,
        files: hs,
        activePath: Ds,
        pluginName: jj,
        pluginFile: dj,
        pluginSource: fj,
        setActiveDocReplacer: Jj,
        showAiHints: Gj,
        canAiChangeCode: Yj = Ks
      } = ss;
      const [Xj, rj] = (0, Ys.useState)(null), Ej = null === Ms || void 0 === Ms ? void 0 : Ms.version, qj = null === Ms || void 0 === Ms ? void 0 : Ms.clientID, Nj = (0, Ys.useRef)({
        isLobbyCode: ds,
        files: hs,
        code: xs,
        activePath: Ds
      }), Kj = (0, Ys.useRef)(ts);
      Kj.current = ts;
      const wj = (0, Ys.useRef)(null),
        Lj = (0, Ys.useRef)(Ms);
      Lj.current = Ms;
      const Vj = (0, Ys.useRef)(null),
        Oj = (0, Ys.useRef)(null),
        pj = (0, Ys.useRef)(null),
        uj = (0, Ys.useRef)(Ss);
      uj.current = Ss;
      const gj = (0, Ys.useRef)(xs);
      gj.current = xs;
      const Sj = (0, Ys.useRef)(fj);
      Sj.current = fj;
      const cj = function(ss, ds, xs, fs) {
        return xs ? `/plugin-preview/${xs}/${null!==fs&&void 0!==fs?fs:"index.ts"}` : ss ? lj(null !== ds && void 0 !== ds ? ds : us.i) : aj
      }(ds, Ds, jj, dj);
      (0, Ys.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ss,
            files: ds,
            code: xs,
            activePath: fs
          } = Nj.current, Bs = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Vs().ModuleKind.ESNext,
            moduleResolution: Vs().ModuleResolutionKind.Bundler,
            target: Vs().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(ps.f).map((ss => [ss.specifier, [ss.typesVfsPath]])))
            }
          }, Gs = new Map, Ys = [];
          if (ss) {
            const ss = null !== ds && void 0 !== ds ? ds : {
              [us.i]: xs || "\n"
            };
            for (const [ds, xs] of Object.entries(ss)) {
              const ss = lj(ds);
              Gs.set(ss, xs || "\n"), Ys.push(ss)
            }
            const Bs = lj(null !== fs && void 0 !== fs ? fs : us.i);
            Gs.has(Bs) ? Gs.set(Bs, xs || "\n") : (Gs.set(Bs, xs || "\n"), Ys.push(Bs)), Gs.set("/node_modules/@bloxd/index.d.ts", qs.default), Ys.push("/node_modules/@bloxd/index.d.ts");
            for (const ds of Object.values(ps.f)) {
              Gs.set(ds.typesVfsPath, ds.types), Ys.push(ds.typesVfsPath);
              for (const [ss, xs] of Object.entries(ds.files)) {
                const fs = `/plugin-preview/${ds.name}/${ss}`;
                Gs.set(fs, xs || "\n"), Ys.push(fs)
              }
            }
          } else Gs.set(aj, xs || "\n"), Ys.push(aj);
          Gs.set("/globals.d.ts", ss ? Es.c : rs.e), Gs.set("/lib.d.ts", Ns.c), Ys.push("/globals.d.ts", "/lib.d.ts");
          const Xs = ws.e(Gs),
            Ks = ws.i(Xs, Ys, Vs(), Bs);
          rj({
            vE: Ks,
            fsMap: Gs
          })
        }()
      }), []), (0, Ys.useEffect)((() => {
        var ss, fs;
        if (!Xj || !ds) return;
        const {
          vE: Bs,
          fsMap: Gs
        } = Xj;
        if (function(ss, ds, xs) {
            const fs = new Set;
            for (const [Bs, Gs] of Object.entries(xs)) {
              const xs = lj(Bs);
              fs.add(xs);
              const Ys = Gs || "\n";
              ds.get(xs) !== Ys && (ds.set(xs, Ys), Rj(ss, xs, Ys))
            }
            for (const Bs of [...ds.keys()]) "/globals.d.ts" === Bs || "/lib.d.ts" === Bs || Bs.startsWith("/node_modules/") || Bs.startsWith("/plugin-preview/") || fs.has(Bs) || (ds.delete(Bs), ss.getSourceFile(Bs) && ss.deleteFile(Bs))
          }(Bs, Gs, null !== hs && void 0 !== hs ? hs : {
            [us.i]: xs || "\n"
          }), jj) return void Rj(Bs, cj, fj || "\n");
        const Ys = null !== (ss = null === (fs = wj.current) || void 0 === fs ? void 0 : fs.state.doc.toString()) && void 0 !== ss ? ss : xs;
        Rj(Bs, cj, Ys || "\n")
      }), [hs, Ds, Xj, jj, fj, cj, xs, ds]), (0, Ys.useEffect)((() => {
        if (!Xj) return;
        const {
          vE: ss
        } = Xj;
        Rj(ss, cj, (jj ? fj : xs) || "\n")
      }), [xs, jj, fj, cj, Xj]), (0, Ys.useEffect)((() => () => {
        Oj.current && (Oj.current(), Oj.current = null)
      }), []), (0, Ys.useEffect)((() => (Jj(((ss, ds) => {
        if (jj) return !1;
        const xs = wj.current,
          fs = Lj.current,
          Bs = fs ? (0, gs.w)(fs.docKey) : null;
        if (!xs || !fs || Vj.current !== fs.clientID || ss !== Bs) return !1;
        const Gs = xs.state.doc.toString();
        return Gs !== ds && xs.dispatch({
          changes: {
            from: 0,
            to: Gs.length,
            insert: ds
          }
        }), !0
      })), () => {
        wj.current = null, Vj.current = null, Jj(null)
      })), [Jj, jj]);
      const vj = ds ? jj ? null : null !== Ds && void 0 !== Ds ? Ds : us.i : ij.c,
        Uj = xj(wj, vj);
      Bj(wj, Ls), (0, Rs.e)("FormatCode", (() => {
        if (!Xj || !wj.current || jj) return;
        const {
          vE: ss,
          fsMap: xs
        } = Xj, fs = ss.getSourceFile(cj).getFullText();
        let Bs = 0;
        if (ds && hs)
          for (const [ds, Xs] of Object.entries(hs)) ds !== (null !== Ds && void 0 !== Ds ? Ds : us.i) && (Bs += Xs.length);
        const Gs = function(ss, ds, xs, fs, Bs) {
          const Gs = ss.languageService.getFormattingEditsForDocument(fs, Pj);
          if (!Gs.length) return bs.c.error("Code is already formatted.");
          Gs.sort(((ss, ds) => ds.span.start - ss.span.start));
          let Ys = ss.getSourceFile(fs).getFullText();
          for (const Xs of Gs) Ys = Ys.slice(0, Xs.span.start) + Xs.eX + Ys.slice(Xs.span.start + Xs.span.length);
          return Ys !== (xs ? (0, es.l)(Ys, Bs) : (0, es.k)(Ys)) ? bs.c.error("Formatting the code will go beyond the character limit.") : bs.c.value(Ys)
        }(ss, 0, ds, cj, Bs);
        if (Gs.isError()) return void Ls({
          message: Gs.asError().message,
          type: "warning"
        });
        const Ys = Gs.getValue();
        Ys && (wj.current.dispatch({
          changes: {
            from: 0,
            to: fs.length,
            insert: Ys
          },
          selection: {
            anchor: Ys.length
          }
        }), Rj(ss, cj, Ys), Xs(Ys))
      }));
      const Tj = (0, Ys.useMemo)((() => {
        if (!Xj) return [];
        const {
          vE: ss,
          fsMap: xs
        } = Xj;
        ! function(ss, ds, xs, fs) {
          if (ss.getSourceFile(xs)) return;
          const Bs = fs || "\n";
          ds.set(xs, Bs), ss.createFile(xs, Bs)
        }(ss, xs, cj, (jj ? Sj.current : gj.current) || "\n");
        const Ys = ds && oj(jj ? null !== dj && void 0 !== dj ? dj : "index.ts" : Ds),
          Xs = [(0, Bs.d)({
            jsx: !1,
            typescript: Ys
          }), Gs.h.highest(Gs.d.domEventHandlers({
            keydown: ss => "Escape" === ss.key ? (uj.current(), ss.stopPropagation(), !0) : (ss.stopPropagation(), !1)
          })), (0, fs.c)({
            override: [bj(ss, cj)],
            addToOptions: [Wj]
          }), Hs.o.fromClass(class {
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
                (0, zs.mb)(this.view.state, ss) || (0, zs.O)(this.view, ss, as) || this.scheduleParse()
              }), ls))
            }
          }), ...sj, Gs.d.lineWrapping, Gs.n.define({
            create: Qj(ss, ks, cj),
            update(ds, xs) {
              const fs = xs.effects.some((ss => ss.is(nj)));
              return xs.docChanged || xs.selection || fs ? (Rj(ss, cj, xs.state.doc.toString()), Qj(ss, ks, cj)(xs.state)) : ds
            },
            provide: ss => Gs.x.computeN([ss], (ds => ds.field(ss)))
          }), (0, Gs.w)(kj(ss, cj)), (0, is.c)(mj(ds, ss, cj)), Gs.r.fromClass(class {
            constructor(ss) {
              this.view = ss, this.searchPanel = null
            }
            update(ss) {
              const ds = ss.view.dom.querySelector(".cm-search");
              if (ds !== this.searchPanel) {
                if (this.searchPanel = ds, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ss => {
                  "Escape" === ss.key && (0, Fs.e)(this.view), ss.stopPropagation()
                }))
              }
            }
          })];
        Gj && !jj && Xs.push(ej(ds ? null !== Ds && void 0 !== Ds ? Ds : us.i : ij.c, Yj));
        const rs = Lj.current;
        if (rs && !jj) {
          Xs.push(... function(ss, ds, xs, fs, Bs) {
            let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ys = (0, gs.w)(xs),
              Xs = Hs.o.fromClass(class {
                constructor(ss) {
                  this.view = ss, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Ts.k.subscribe("codeCollab", (ss => {
                    ss.docKey === Ys && ss.type === gs.d.Updates && (ss.updates ? this.applyUpdates(ss.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ss) {
                  const ds = JSON.parse(ss).map((ss => ({
                    clientID: ss.clientID,
                    changes: cs.ChangeSet.fromJSON(ss.changes)
                  })));
                  ds.length > 0 && (this.view.dispatch((0, Ws.j)(this.view.state, ds)), Bs && Bs(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ss) {
                  Gs && (ss.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ss = (0, Ws.m)(this.view.state);
                  if (this.pushing || !ss.length) return;
                  const ds = Date.now() - this.lastPushTime;
                  if (ds < As) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), As - ds)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Zs);
                  const xs = (0, Ws.h)(this.view.state),
                    Bs = ss.map((ss => ({
                      clientID: ss.clientID,
                      changes: ss.changes.toJSON()
                    }))),
                    Gs = JSON.stringify(Bs);
                  Gs.length <= gs.e ? vs.gameBridge.send("sendCodeCollab", {
                    cj: gs.c.Push,
                    Hj: Ys,
                    vj: xs,
                    yj: Gs
                  }) : (0, ys.postJsonWithMetricsCookiesAndJsonResponse)(`${fs.gsUrl}/code/collab-push`, Us.t["collab-push"].toBuffer({
                    gameNameWithVariation: fs.gameNameWithVariation,
                    lobbyName: fs.lobbyName,
                    docKey: Ys,
                    version: xs,
                    updates: Gs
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
                  const ss = (0, Ws.h)(this.view.state);
                  (0, ys.postJsonWithMetricsCookiesAndJsonResponse)(`${fs.gsUrl}/code/collab-pull`, Us.t["collab-pull"].toBuffer({
                    gameNameWithVariation: fs.gameNameWithVariation,
                    lobbyName: fs.lobbyName,
                    docKey: Ys,
                    fromVersion: ss
                  }), {
                    retries: 1
                  }).then((ss => {
                    this.destroyed || (ss.fullDoc ? Ts.k.EE("codeCollabRejoin", {
                      docKey: Ys,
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
                  if (ss - this.lastCursorSent < Cs) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Cs)));
                  this.lastCursorSent = ss;
                  const ds = this.view.state.selection.main;
                  vs.gameBridge.send("sendCodeCollab", {
                    cj: gs.c.Cursor,
                    Hj: Ys,
                    zj: ds.anchor,
                    aj: ds.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Ts.k.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Ws.d)({
              startVersion: ss,
              clientID: ds
            }), Xs]
          }(Ej, qj, rs.docKey, rs.httpConfig, (ss => {
            var ds;
            null === (ds = Kj.current) || void 0 === ds || ds.call(Kj, ss)
          }), Ks));
          const ss = function(ss, ds) {
            const xs = (0, gs.w)(ss);
            return {
              extensions: [ns],
              connect(ss) {
                if (ds) {
                  const xs = ds.map((ss => ms.of({
                    playerId: ss.playerId,
                    playerName: ss.playerName,
                    colour: ss.colour,
                    anchor: ss.anchor,
                    head: ss.head,
                    lastMoved: Date.now()
                  })));
                  xs.length > 0 && ss.dispatch({
                    effects: xs
                  })
                }
                const fs = Ts.k.subscribe("codeCollab", (ds => {
                    if (ds.docKey === xs)
                      if (ds.type === gs.d.RemoteCursor) ss.dispatch({
                        effects: ms.of({
                          playerId: ds.playerId,
                          playerName: ds.playerName,
                          colour: ds.colour,
                          anchor: ds.anchor,
                          head: ds.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (ds.type === gs.d.Presence) {
                      const xs = JSON.parse(ds.peers),
                        fs = new Set(xs.map((ss => ss.playerId))),
                        Bs = ss.state.field(ns),
                        Gs = [];
                      for (const [ss] of Bs.cursors) fs.has(ss) || Gs.push(Is.of(ss));
                      Gs.length > 0 && ss.dispatch({
                        effects: Gs
                      })
                    }
                  })),
                  Bs = setInterval((() => {
                    ss.dom.isConnected ? ss.dispatch({
                      effects: Qs.of(Date.now())
                    }) : clearInterval(Bs)
                  }), os);
                return () => {
                  Ts.k.unsubscribe(fs), clearInterval(Bs)
                }
              }
            }
          }(rs.docKey, rs.existingCursors);
          Xs.push(...ss.extensions), pj.current = ss.connect
        } else pj.current = null;
        return Xs
      }), [ds, Xj, ks, Ej, qj, cj, Ds, jj, dj, Ks, Gj, Yj]);
      if (!Xj || !Ms && !jj) return (0, Hj.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Hj.jsx)(Os.d, {})
      });
      const yj = jj ? `plugin-${jj}-${null!==dj&&void 0!==dj?dj:"index.ts"}` : Ms ? `collab-${Ms.clientID}` : `local-${ds}`;
      return (0, Hj.jsx)(Gs.u, {
        value: jj ? null !== fj && void 0 !== fj ? fj : "" : xs,
        onChange: Xs,
        extensions: Tj,
        className: "CodeEditorContent",
        theme: Ps ? Fj : "dark",
        editable: Ks && !jj,
        basicSetup: Mj,
        onCreateEditor: ss => {
          var ds;
          wj.current = ss, Vj.current = null !== (ds = null === Ms || void 0 === Ms ? void 0 : Ms.clientID) && void 0 !== ds ? ds : null, Uj(ss), Oj.current && Oj.current(), pj.current && (Oj.current = pj.current(ss))
        }
      }, yj)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);