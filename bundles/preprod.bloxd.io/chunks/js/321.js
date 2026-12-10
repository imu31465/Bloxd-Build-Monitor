export const id = 321;
export const ids = [321];
export const modules = {
  53220: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => sW
    });
    var mr = or(53225),
      xr = or(53265),
      Vr = or(53273),
      Zr = or(68),
      dr = or(79),
      Rr = or(53290),
      gr = or(53296),
      Xr = or(6953),
      nr = or(53298),
      Sr = or(2286),
      Er = or(53300),
      Br = or(53320),
      Nr = or.n(Br),
      Ur = or(53277),
      zr = or(53283),
      Dr = or(1743),
      pr = or(40653),
      Kr = or(727),
      Lr = or(3945),
      lr = or(39673),
      Qr = or(1725),
      Fr = or(699),
      ar = or(1374),
      Cr = or(53375),
      Ar = or(53231),
      fr = or(53233),
      wr = or(2321),
      Or = or(3132),
      kr = or(25),
      hr = or(1270);
    const cr = 1e4,
      br = 250,
      Gr = 250;
    var tr = or(53246);
    const er = 50,
      Ir = 100;
    const vr = 2e3,
      Mr = Ar.H.define(),
      Jr = Ar.H.define(),
      qr = Ar.H.define();
    class Hr extends fr.s {
      constructor(rr, Wr, or) {
        super(), this.colour = rr, this.playerName = Wr, this.showName = or
      }
      toDOM() {
        const rr = document.createElement("span");
        rr.className = "cm-remote-cursor-wrapper", rr.style.borderLeftColor = this.colour;
        const Wr = document.createElement("span");
        if (Wr.className = "cm-remote-cursor", Wr.style.borderLeftColor = this.colour, rr.appendChild(Wr), this.showName) {
          const Wr = document.createElement("span");
          Wr.className = "cm-remote-cursor-name", Wr.style.backgroundColor = this.colour, Wr.textContent = this.playerName, rr.appendChild(Wr)
        }
        return rr
      }
      eq(rr) {
        return this.colour === rr.colour && this.playerName === rr.playerName && this.showName === rr.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function ur(rr, Wr) {
      const or = [],
        mr = [];
      for (const [, Zr] of rr) {
        const rr = Wr - Zr.lastMoved < vr;
        if (or.push({
            pos: Zr.head,
            decoration: fr.d.widget({
              widget: new Hr(Zr.colour, Zr.playerName, rr),
              side: 1
            })
          }), Zr.anchor !== Zr.head) {
          const rr = Math.min(Zr.anchor, Zr.head),
            Wr = Math.max(Zr.anchor, Zr.head);
          mr.push({
            from: rr,
            to: Wr,
            decoration: fr.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Zr.colour}33`
              }
            })
          })
        }
      }
      const xr = new Ar.A,
        Vr = [];
      for (const Zr of or) Vr.push({
        bias: 1,
        deco: Zr.decoration,
        from: Zr.pos,
        to: Zr.pos
      });
      for (const Zr of mr) Vr.push({
        bias: 0,
        deco: Zr.decoration,
        from: Zr.from,
        to: Zr.to
      });
      Vr.sort(((rr, Wr) => rr.from - Wr.from || rr.deco.startSide - Wr.deco.startSide || rr.bias - Wr.bias));
      for (const Zr of Vr) xr.add(Zr.from, Zr.to, Zr.deco);
      return xr.finish()
    }
    const Tr = Ar.I.define({
      create: () => ({
        cursors: new Map,
        nm: fr.d.none
      }),
      update(rr, Wr) {
        let or = rr.cursors,
          mr = !1;
        if (Wr.docChanged) {
          const rr = new Map;
          for (const [mr, xr] of or) rr.set(mr, {
            ...xr,
            anchor: Wr.changes.mapPos(xr.anchor, 1),
            head: Wr.changes.mapPos(xr.head, 1)
          });
          or = rr, mr = !0
        }
        for (const xr of Wr.effects)
          if (xr.is(Mr)) {
            if (!Number.isInteger(xr.value.anchor) || !Number.isInteger(xr.value.head)) {
              console.warn(`Code Editor: ignored player ${xr.value.playerId}'s cursor at ${xr.value.anchor}-${xr.value.head}`);
              continue
            }
            const Vr = Wr.state.doc.length,
              Zr = {
                ...xr.value,
                anchor: Math.min(xr.value.anchor, Vr),
                head: Math.min(xr.value.head, Vr)
              };
            or === rr.cursors && (or = new Map(or)), or.set(Zr.playerId, Zr), mr = !0
          } else xr.is(Jr) ? or.has(xr.value) && (or === rr.cursors && (or = new Map(or)), or.delete(xr.value), mr = !0) : xr.is(qr) && (mr = !0);
        return mr ? {
          cursors: or,
          nm: ur(or, Date.now())
        } : rr
      },
      provide: rr => fr.i.nm.from(rr, (rr => rr.nm))
    });
    const Yr = Ar.H.define(),
      sr = fr.d.mark({
        class: "CodeInsertFlash"
      }),
      yr = Ar.I.define({
        create: () => fr.d.none,
        update(rr, Wr) {
          let or = rr.map(Wr.changes);
          for (const mr of Wr.effects) mr.is(Yr) && (or = mr.value ? fr.d.set(sr.range(mr.value.from, mr.value.to)) : fr.d.none);
          return or
        },
        provide: rr => fr.i.nm.from(rr)
      }),
      ir = Ar.I.define({
        create: () => !1,
        update: (rr, Wr) => rr || void 0 !== Wr.annotation(Ar.P.userEvent) && !Wr.annotation(Ar.P.remote)
      }),
      Pr = [yr, ir];

    function jr(rr) {
      return rr.field(ir)
    }
    const rW = 3e4;

    function WW(rr, Wr) {
      const or = (0, Zr.useRef)(null);
      (0, Zr.useEffect)((() => {
        var rr;
        (null === (rr = or.current) || void 0 === rr ? void 0 : rr.path) !== Wr && (or.current = null)
      }), [Wr]);
      const mr = rr => {
        var mr;
        const xr = or.current;
        if (null === rr || void 0 === rr || !rr.dom.isConnected || !xr || xr.path !== Wr) return;
        or.current = null;
        const {
          pn: Zr
        } = xr;
        if (Zr && null !== Zr.text && performance.now() - Zr.at < rW) {
          const Wr = function(rr, Wr) {
            if (rr === Wr) return null;
            const or = Math.min(rr.length, Wr.length);
            let mr = 0;
            for (; mr < or && rr[mr] === Wr[mr];) mr++;
            let xr = 0;
            for (; xr < or - mr && rr[rr.length - 1 - xr] === Wr[Wr.length - 1 - xr];) xr++;
            return {
              from: mr,
              to: rr.length - xr,
              insert: Wr.slice(mr, Wr.length - xr)
            }
          }(rr.state.doc.toString(), Zr.text);
          null !== Wr && rr.dispatch({
            changes: Wr,
            userEvent: Zr.placed ? "input" : void 0
          })
        }
        const {
          doc: dr
        } = rr.state, Rr = dr.line(Math.min(Math.max(xr.line, 1), dr.lines)), gr = Rr.from + Math.min(null !== (mr = xr.column) && void 0 !== mr ? mr : 0, Rr.length);
        rr.dispatch({
          selection: {
            anchor: gr
          },
          effects: Vr.c.scrollIntoView(gr, {
            y: "center"
          }),
          userEvent: null !== Zr && void 0 !== Zr && Zr.placed ? "select" : void 0
        }), !1 !== (null === Zr || void 0 === Zr ? void 0 : Zr.focused) && rr.focus()
      };
      return (0, Qr.e)("CodeEditorGoToLine", (Wr => {
        or.current = Wr, mr(rr.current)
      })), (0, Qr.e)("CodeEditorKeepEdits", (() => {
        const mr = rr.current;
        if (null === mr || !mr.dom.isConnected || null === Wr) return;
        const {
          doc: xr,
          selection: Vr
        } = mr.state, {
          head: Zr
        } = Vr.main, dr = xr.lineAt(Zr), Rr = {
          text: (0, Cr.k)(mr.state).length > 0 ? xr.toString() : null,
          at: performance.now(),
          focused: mr.hasFocus,
          placed: jr(mr.state)
        };
        or.current = {
          path: Wr,
          line: dr.number,
          column: Zr - dr.from,
          pn: Rr
        }
      })), rr => {
        var xr;
        const Vr = or.current;
        !1 === (null === Vr || void 0 === Vr || null === (xr = Vr.pn) || void 0 === xr ? void 0 : xr.focused) && Vr.path === Wr || rr.focus(), mr(rr)
      }
    }
    var oW = or(4904),
      mW = or(1329);

    function xW(rr, Wr) {
      const {
        t: or
      } = (0, mW.v)();
      (0, Qr.e)("CodeEditorInsertText", (mr => {
        let {
          text: xr,
          focus: Vr
        } = mr;
        const Zr = rr.current,
          dr = null !== Zr && void 0 !== Zr && Zr.dom.isConnected ? function(rr, Wr) {
            if (!jr(rr)) return null;
            const {
              from: or,
              to: mr
            } = rr.selection.main, xr = or + Wr.length;
            return {
              changes: {
                from: or,
                to: mr,
                insert: Wr
              },
              selection: {
                anchor: xr
              },
              effects: [fr.i.scrollIntoView(xr, {
                y: "center"
              }), Yr.of({
                from: or,
                to: xr
              })],
              userEvent: "input"
            }
          }(Zr.state, xr) : null;
        null !== Zr && null !== dr ? (Zr.dispatch(dr), Vr && Zr.focus(), setTimeout((() => {
          Zr.dom.isConnected && Zr.dispatch({
            effects: Yr.of(null)
          })
        }), 1500)) : (0, oW.f)(xr).then((() => {
          Wr({
            message: or("codeEditorWorld:pickCopied", {
              coords: xr
            }),
            type: "success"
          })
        }), (rr => {
          console.error("Pick could not copy the coordinates", rr), Wr({
            message: or("codeEditorWorld:pickPlaceCursor", {
              coords: xr
            }),
            type: "warning"
          })
        }))
      }))
    }
    var VW = or(53261);
    const ZW = "#e45649",
      dW = "#383a42",
      RW = "#696c77",
      gW = "#986801",
      XW = "#e5e5e6",
      nW = "#fafafa",
      SW = "#eaeaeb",
      EW = "#526fff",
      BW = fr.i.theme({
        "&": {
          color: dW,
          backgroundColor: nW
        },
        ".cm-content": {
          caretColor: EW
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: EW
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: dW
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
          backgroundColor: nW,
          color: RW,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: XW
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: SW
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: SW,
          borderBottomColor: SW
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: XW,
            color: dW
          }
        }
      }, {
        dark: !1
      }),
      NW = tr.c.define([{
        tag: VW.k.keyword,
        color: "#a626a4"
      }, {
        tag: [VW.k.name, VW.k.deleted, VW.k.character, VW.k.propertyName, VW.k.macroName],
        color: ZW
      }, {
        tag: [VW.k.function(VW.k.variableName), VW.k.labelName],
        color: "#4078f2"
      }, {
        tag: [VW.k.color, VW.k.constant(VW.k.name), VW.k.standard(VW.k.name)],
        color: gW
      }, {
        tag: [VW.k.definition(VW.k.name), VW.k.separator],
        color: dW
      }, {
        tag: [VW.k.typeName, VW.k.className, VW.k.number, VW.k.changed, VW.k.annotation, VW.k.modifier, VW.k.self, VW.k.namespace],
        color: "#c18401"
      }, {
        tag: [VW.k.operator, VW.k.operatorKeyword, VW.k.url, VW.k.escape, VW.k.regexp, VW.k.link, VW.k.special(VW.k.string)],
        color: "#0184bc"
      }, {
        tag: [VW.k.meta, VW.k.comment],
        color: RW
      }, {
        tag: VW.k.strong,
        fontWeight: "bold"
      }, {
        tag: VW.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: VW.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: VW.k.link,
        color: RW,
        textDecoration: "underline"
      }, {
        tag: VW.k.heading,
        fontWeight: "bold",
        color: ZW
      }, {
        tag: [VW.k.atom, VW.k.bool, VW.k.special(VW.k.variableName)],
        color: gW
      }, {
        tag: [VW.k.processingInstruction, VW.k.string, VW.k.inserted],
        color: "#50a14f"
      }, {
        tag: VW.k.invalid,
        color: "#000000"
      }]),
      UW = [BW, (0, tr.pb)(NW)];
    var zW = or(40736),
      DW = or(53382);
    const pW = Vr.h.define(),
      KW = Vr.i.define({
        create: () => !1,
        update(rr, Wr) {
          for (const or of Wr.effects) or.is(pW) && (rr = or.value);
          return rr
        }
      }),
      LW = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function lW(rr, Wr) {
      return [KW, Vr.j.fromClass(class {
        constructor(rr) {
          this.view = rr, this.onDown = rr => {
            const Wr = rr.target instanceof Element && null !== rr.target.closest(".cm-tooltip");
            0 !== rr.button || Wr || this.view.state.field(KW) || this.view.dispatch({
              effects: pW.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(KW) && this.view.dispatch({
              effects: pW.of(!1)
            })
          }, rr.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Vr.s.compute(["selection", KW], (or => function(rr, Wr, or) {
        const mr = rr.selection.main;
        return mr.empty || rr.field(KW) || rr.sliceDoc(mr.from, mr.to).trim().length < 2 ? null : {
          pos: mr.from,
          above: !0,
          create: rr => {
            const mr = document.createElement("div");
            mr.className = "CodeSelectionActions", mr.setAttribute("role", "toolbar"), mr.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: xr,
                label: Vr
              }
              of LW) {
              if (!or && "explain" !== xr) continue;
              const Zr = document.createElement("button");
              Zr.type = "button", Zr.textContent = Vr, "change" !== xr && (Zr.title = DW.e, Zr.dataset.asksAi = "true"), Zr.addEventListener("mousedown", (rr => {
                rr.preventDefault()
              })), Zr.addEventListener("click", (() => {
                const or = rr.state.selection.main;
                if (or.empty) return;
                const mr = {
                  action: xr,
                  path: Wr,
                  fromLine: rr.state.doc.lineAt(or.from).number,
                  toLine: rr.state.doc.lineAt(or.to > or.from && rr.state.doc.lineAt(or.to).from === or.to ? or.to - 1 : or.to).number,
                  text: rr.state.sliceDoc(or.from, or.to)
                };
                kr.l.Un("WorldCodeAiSelection", mr), rr.dispatch({
                  selection: {
                    anchor: or.to
                  }
                })
              })), mr.appendChild(Zr)
            }
            return {
              dom: mr
            }
          }
        }
      }(or, rr, Wr)))]
    }

    function QW(rr, Wr, or) {
      const mr = or || "\n",
        xr = rr.getSourceFile(Wr);
      (null === xr || void 0 === xr ? void 0 : xr.text) !== mr && (xr && rr.deleteFile(Wr), rr.createFile(Wr, mr))
    }
    const FW = new WeakMap;

    function aW(rr, Wr) {
      let or;
      const mr = new Map;
      return xr => {
        var Vr, Zr, dr;
        null === (Vr = or) || void 0 === Vr || Vr.disconnect(), or = new AW;
        const Rr = or.whenVisible,
          gr = rr.languageService.getCompletionsAtPosition(Wr, xr.pos, {}),
          Xr = rr.getSourceFile(Wr);
        if (!gr) return {
          from: xr.pos,
          options: []
        };
        let nr = null !== (Zr = null === (dr = gr.optionalReplacementSpan) || void 0 === dr ? void 0 : dr.start) && void 0 !== Zr ? Zr : xr.pos;
        if (!gr.optionalReplacementSpan) {
          const rr = xr.state.doc.sliceString(0, xr.pos);
          for (; nr > 0 && /[\w$]/.test(rr[nr - 1]);) nr--
        }
        const Sr = gr.entries.filter((rr => rr.kind !== Nr().ScriptElementKind.warning));
        return {
          from: nr,
          options: Sr.map((or => {
            var Vr, Zr, dr, gr;
            const Sr = null !== (Vr = null === (Zr = or.replacementSpan) || void 0 === Zr ? void 0 : Zr.start) && void 0 !== Vr ? Vr : nr,
              Er = or.replacementSpan ? or.replacementSpan.start + or.replacementSpan.length : xr.pos,
              Br = null !== (dr = or.insertText) && void 0 !== dr ? dr : or.name;
            let Ur;
            const zr = () => (Ur || rr.getSourceFile(Wr) !== Xr || (Ur = rr.languageService.getCompletionEntryDetails(Wr, xr.pos, or.name, {}, or.source, {}, or.data)), Ur),
              Dr = {
                label: or.name,
                info: () => {
                  var rr;
                  const Wr = Nr().displayPartsToString(null === (rr = zr()) || void 0 === rr ? void 0 : rr.documentation);
                  return Wr ? document.createTextNode(Wr) : null
                },
                apply: rr => {
                  rr.dispatch({
                    changes: {
                      from: Sr,
                      to: Er,
                      insert: Br
                    },
                    selection: {
                      anchor: Sr + Br.length
                    }
                  })
                }
              };
            return FW.set(Dr, {
              details: zr,
              whenVisible: Rr,
              knownType: mr,
              typeKey: `${or.name}\0${null!==(gr=or.source)&&void 0!==gr?gr:""}`
            }), Dr
          }))
        }
      }
    }
    const CW = {
      position: 80,
      render(rr) {
        const Wr = FW.get(rr);
        if (!Wr) return null;
        const or = document.createElement("span");
        return or.className = "cm-completionDetail", or.textContent = Wr.knownType.get(Wr.typeKey) || "\xa0", Wr.whenVisible(or, (() => {
          const rr = Wr.details();
          if (rr) {
            const mr = Nr().displayPartsToString(rr.displayParts);
            Wr.knownType.set(Wr.typeKey, mr), or.textContent = mr || "\xa0"
          }
        })), or
      }
    };
    class AW {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((rr => {
          for (const mr of rr) {
            var Wr, or;
            if (mr.isIntersecting) null === (Wr = this.observer) || void 0 === Wr || Wr.unobserve(mr.target), null === (or = this.callbacks.get(mr.target)) || void 0 === or || or()
          }
        })), this.whenVisible = (rr, Wr) => {
          this.observer ? (this.callbacks.set(rr, Wr), this.observer.observe(rr)) : Wr()
        }
      }
      disconnect() {
        var rr;
        null === (rr = this.observer) || void 0 === rr || rr.disconnect()
      }
    }
    var fW = or(1425);
    const wW = new Set(["(", "{", "[", "<"]),
      OW = new Set([")", "}", "]", ">"]),
      kW = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function hW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function or(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = [];
        for (const xr of rr) {
          let rr;
          rr = "punctuation" === xr.kind ? kW.text : "parameterName" === xr.kind ? kW.parameterName : Wr, mr.push({
            str: xr.text,
            style: {
              color: rr,
              opacity: or ? .5 : void 0
            }
          })
        }
        return mr
      }
      const mr = [];
      if (mr.push(...or(rr.prefixDisplayParts, kW.text)), rr.parameters.length > 0) {
        mr.push("\n");
        for (let xr = 0; xr < rr.parameters.length; xr++) {
          const Vr = rr.parameters[xr];
          mr.push("\t"), mr.push(...or(Vr.displayParts, kW.parameter, null !== Wr && xr !== Wr)), mr.push("\n")
        }
      }
      return mr.push(...or(rr.suffixDisplayParts, kW.suffix)), rr.documentation && (mr.push("\n\n"), mr.push(...or(rr.documentation, kW.docs))), mr
    }
    var cW = function(rr) {
      return rr[rr.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", rr[rr.DuplicateIdentifier = 2300] = "DuplicateIdentifier", rr
    }(cW || {});
    const bW = new Set([cW.DuplicateIdentifier]),
      GW = new Set([cW.VariableDefinedElsewhere]),
      tW = new Set([]),
      eW = "/index.js";

    function IW(rr) {
      return "/" + rr
    }

    function vW(rr) {
      return !!rr && ((0, Lr.o)(rr) || (0, Lr.m)(rr))
    }

    function MW(rr, Wr, or) {
      return () => {
        let mr = [...Wr.languageService.getSemanticDiagnostics(or), ...Wr.languageService.getSyntacticDiagnostics(or)];
        return mr = mr.filter((rr => !(0, Fr.E)(rr.start) && !(0, Fr.E)(rr.length) && !bW.has(rr.code))), rr || (mr = mr.filter((rr => !GW.has(rr.code)))), mr.map((rr => ({
          from: rr.start,
          to: rr.start + rr.length,
          message: "string" === typeof rr.messageText ? rr.messageText : rr.messageText.messageText,
          severity: tW.has(rr.code) ? "warning" : "error"
        })))
      }
    }

    function JW(rr) {
      return Wr => {
        const or = document.createElement("div");
        or.className = "CodeEditorTooltip";
        let mr = !1;
        return queueMicrotask((() => {
          mr || (dr.render((0, fW.jsx)(Sr.d, {
            text: rr
          }), or), Wr.requestMeasure())
        })), {
          dom: or,
          destroy() {
            mr = !0, queueMicrotask((() => {
              dr.unmountComponentAtNode(or)
            }))
          }
        }
      }
    }

    function qW(rr, Wr, or) {
      return mr => {
        var xr;
        if (!Wr) return [];
        const Vr = null === (xr = mr.selection.zS[0]) || void 0 === xr ? void 0 : xr.head;
        if (void 0 === Vr) return [];
        const Zr = rr.languageService.getSignatureHelpItems(or, Vr, {});
        if (!Zr || !Zr.items.length) return [];
        const dr = Zr.applicableSpan.start - Zr.items[0].prefixDisplayParts.map((rr => rr.text)).join("").length,
          Rr = Zr.applicableSpan.start,
          gr = mr.doc.lineAt(Vr),
          Xr = gr.from,
          nr = Math.min(gr.to, Vr);
        let Sr, Er;
        return dr < Xr ? (Sr = Xr, Er = nr) : (Sr = dr, Er = Rr), [{
          pos: Sr,
          end: Er,
          above: !1,
          create: JW(hW(Zr.items[0], Zr.argumentIndex))
        }]
      }
    }

    function HW(rr, Wr) {
      return (or, mr, xr) => {
        const Vr = rr.languageService.getQuickInfoAtPosition(Wr, mr);
        if (!Vr) return [];
        const Zr = Vr.textSpan.start,
          dr = Vr.textSpan.start + Vr.textSpan.length;
        if (mr < Zr || mr >= dr) return [];
        if (Vr.kind === Nr().ScriptElementKind.memberFunctionElement || Vr.kind === Nr().ScriptElementKind.variableElement && "declare" === Vr.kindModifiers) {
          const rr = Vr.displayParts.findIndex((rr => "space" === rr.kind)); - 1 !== rr && (Vr.displayParts = Vr.displayParts.slice(rr));
          const Wr = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            or = Vr.displayParts.findIndex((rr => "punctuation" === rr.kind && "(" === rr.text)); - 1 !== or && (Wr.prefixDisplayParts = Vr.displayParts.slice(0, or + 1), Vr.displayParts = Vr.displayParts.slice(or + 1));
          const mr = Vr.displayParts.findLastIndex((rr => "punctuation" === rr.kind && ")" === rr.text)); - 1 !== mr && (Wr.suffixDisplayParts = Vr.displayParts.slice(mr), Vr.displayParts = Vr.displayParts.slice(0, mr));
          let xr = 0,
            Rr = [];
          for (const Zr of Vr.displayParts)
            if (wW.has(Zr.text) ? xr++ : OW.has(Zr.text) && xr--, "lineBreak" !== Zr.kind) {
              if ("space" === Zr.kind) {
                if (0 === Rr.length) continue;
                Rr.push({
                  kind: "space",
                  text: " "
                })
              } else Rr.push(Zr);
              0 === xr && "," === Zr.text && (Wr.parameters.push({
                displayParts: Rr
              }), Rr = [])
            } return Rr.length > 0 && Wr.parameters.push({
            displayParts: Rr
          }), Wr.documentation = Vr.documentation, [{
            pos: Zr,
            end: dr,
            above: !0,
            create: JW(hW(Wr))
          }]
        }
        const Rr = [];
        for (const rr of Vr.displayParts) Rr.push({
          str: rr.text,
          style: {
            color: kW.text
          }
        });
        if (Vr.documentation) {
          Rr.push("\n\n");
          for (const rr of Vr.documentation) Rr.push({
            str: rr.text,
            style: {
              color: kW.docs
            }
          })
        }
        return [{
          pos: Zr,
          end: dr,
          above: !0,
          create: JW(Rr)
        }]
      }
    }
    const uW = {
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
      semicolons: Nr().SemicolonPreference.Insert
    };
    const TW = Vr.h.define(),
      YW = {
        lineNumbers: !0,
        tabSize: 4
      };

    function sW(rr) {
      let {
        isLobbyCode: Wr,
        code: or,
        onChange: dr,
        canEditCode: Sr,
        setTemporaryMessage: Br,
        close: Fr,
        showTooltips: Hr,
        lightMode: ur,
        collabState: Yr,
        onRemoteDocChange: sr,
        files: yr,
        activePath: ir,
        pluginName: jr,
        pluginFile: rW,
        pluginSource: oW,
        setActiveDocReplacer: mW,
        showAiHints: VW,
        canAiChangeCode: ZW = Sr
      } = rr;
      const [dW, RW] = (0, Zr.useState)(null), gW = null === Yr || void 0 === Yr ? void 0 : Yr.version, XW = null === Yr || void 0 === Yr ? void 0 : Yr.clientID, nW = (0, Zr.useRef)({
        isLobbyCode: Wr,
        files: yr,
        code: or,
        activePath: ir
      }), SW = (0, Zr.useRef)(sr);
      SW.current = sr;
      const EW = (0, Zr.useRef)(null),
        BW = (0, Zr.useRef)(Yr);
      BW.current = Yr;
      const NW = (0, Zr.useRef)(null),
        DW = (0, Zr.useRef)(null),
        pW = (0, Zr.useRef)(null),
        KW = (0, Zr.useRef)(Fr);
      KW.current = Fr;
      const LW = (0, Zr.useRef)(or);
      LW.current = or;
      const FW = (0, Zr.useRef)(oW);
      FW.current = oW;
      const AW = function(rr, Wr, or, mr) {
        return or ? `/plugin-preview/${or}/${null!==mr&&void 0!==mr?mr:"index.ts"}` : rr ? IW(null !== Wr && void 0 !== Wr ? Wr : Kr.f) : eW
      }(Wr, ir, jr, rW);
      (0, Zr.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: rr,
            files: Wr,
            code: or,
            activePath: mr
          } = nW.current, xr = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Nr().ModuleKind.ESNext,
            moduleResolution: Nr().ModuleResolutionKind.Bundler,
            target: Nr().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(pr.e).map((rr => [rr.specifier, [rr.typesVfsPath]])))
            }
          }, Vr = new Map, Zr = [];
          if (rr) {
            const rr = null !== Wr && void 0 !== Wr ? Wr : {
              [Kr.f]: or || "\n"
            };
            for (const [Wr, or] of Object.entries(rr)) {
              const rr = IW(Wr);
              Vr.set(rr, or || "\n"), Zr.push(rr)
            }
            const xr = IW(null !== mr && void 0 !== mr ? mr : Kr.f);
            Vr.has(xr) ? Vr.set(xr, or || "\n") : (Vr.set(xr, or || "\n"), Zr.push(xr)), Vr.set("/node_modules/@bloxd/index.d.ts", Xr.default), Zr.push("/node_modules/@bloxd/index.d.ts");
            for (const Wr of Object.values(pr.e)) {
              Vr.set(Wr.typesVfsPath, Wr.types), Zr.push(Wr.typesVfsPath);
              for (const [rr, or] of Object.entries(Wr.files)) {
                const mr = `/plugin-preview/${Wr.name}/${rr}`;
                Vr.set(mr, or || "\n"), Zr.push(mr)
              }
            }
          } else Vr.set(eW, or || "\n"), Zr.push(eW);
          Vr.set("/globals.d.ts", rr ? gr.c : Rr.b), Vr.set("/lib.d.ts", nr.b), Zr.push("/globals.d.ts", "/lib.d.ts");
          const dr = Er.d(Vr),
            Sr = Er.f(dr, Zr, Nr(), xr);
          RW({
            Jn: Sr,
            fsMap: Vr
          })
        }()
      }), []), (0, Zr.useEffect)((() => {
        var rr, mr;
        if (!dW || !Wr) return;
        const {
          Jn: xr,
          fsMap: Vr
        } = dW;
        if (function(rr, Wr, or) {
            const mr = new Set;
            for (const [xr, Vr] of Object.entries(or)) {
              const or = IW(xr);
              mr.add(or);
              const Zr = Vr || "\n";
              Wr.get(or) !== Zr && (Wr.set(or, Zr), QW(rr, or, Zr))
            }
            for (const xr of [...Wr.keys()]) "/globals.d.ts" === xr || "/lib.d.ts" === xr || xr.startsWith("/node_modules/") || xr.startsWith("/plugin-preview/") || mr.has(xr) || (Wr.delete(xr), rr.getSourceFile(xr) && rr.deleteFile(xr))
          }(xr, Vr, null !== yr && void 0 !== yr ? yr : {
            [Kr.f]: or || "\n"
          }), jr) return void QW(xr, AW, oW || "\n");
        const Zr = null !== (rr = null === (mr = EW.current) || void 0 === mr ? void 0 : mr.state.doc.toString()) && void 0 !== rr ? rr : or;
        QW(xr, AW, Zr || "\n")
      }), [yr, ir, dW, jr, oW, AW, or, Wr]), (0, Zr.useEffect)((() => {
        if (!dW) return;
        const {
          Jn: rr
        } = dW;
        QW(rr, AW, (jr ? oW : or) || "\n")
      }), [or, jr, oW, AW, dW]), (0, Zr.useEffect)((() => () => {
        DW.current && (DW.current(), DW.current = null)
      }), []), (0, Zr.useEffect)((() => (mW(((rr, Wr) => {
        if (jr) return !1;
        const or = EW.current,
          mr = BW.current,
          xr = mr ? (0, Lr.z)(mr.docKey) : null;
        if (!or || !mr || NW.current !== mr.clientID || rr !== xr) return !1;
        const Vr = or.state.doc.toString();
        return Vr !== Wr && or.dispatch({
          changes: {
            from: 0,
            to: Vr.length,
            insert: Wr
          }
        }), !0
      })), () => {
        EW.current = null, NW.current = null, mW(null)
      })), [mW, jr]);
      const wW = Wr ? jr ? null : null !== ir && void 0 !== ir ? ir : Kr.f : zW.c,
        OW = WW(EW, wW);
      xW(EW, Br), (0, Qr.e)("FormatCode", (() => {
        if (!dW || !EW.current || jr) return;
        const {
          Jn: rr,
          fsMap: or
        } = dW, mr = rr.getSourceFile(AW).getFullText();
        let xr = 0;
        if (Wr && yr)
          for (const [Wr, dr] of Object.entries(yr)) Wr !== (null !== ir && void 0 !== ir ? ir : Kr.f) && (xr += dr.length);
        const Vr = function(rr, Wr, or, mr, xr) {
          const Vr = rr.languageService.getFormattingEditsForDocument(mr, uW);
          if (!Vr.length) return ar.b.error("Code is already formatted.");
          Vr.sort(((rr, Wr) => Wr.span.start - rr.span.start));
          let Zr = rr.getSourceFile(mr).getFullText();
          for (const dr of Vr) Zr = Zr.slice(0, dr.span.start) + dr.zg + Zr.slice(dr.span.start + dr.span.length);
          return Zr !== (or ? (0, lr.m)(Zr, xr) : (0, lr.j)(Zr)) ? ar.b.error("Formatting the code will go beyond the character limit.") : ar.b.value(Zr)
        }(rr, 0, Wr, AW, xr);
        if (Vr.isError()) return void Br({
          message: Vr.asError().message,
          type: "warning"
        });
        const Zr = Vr.getValue();
        Zr && (EW.current.dispatch({
          changes: {
            from: 0,
            to: mr.length,
            insert: Zr
          },
          selection: {
            anchor: Zr.length
          }
        }), QW(rr, AW, Zr), dr(Zr))
      }));
      const kW = (0, Zr.useMemo)((() => {
        if (!dW) return [];
        const {
          Jn: rr,
          fsMap: or
        } = dW;
        ! function(rr, Wr, or, mr) {
          if (rr.getSourceFile(or)) return;
          const xr = mr || "\n";
          Wr.set(or, xr), rr.createFile(or, xr)
        }(rr, or, AW, (jr ? FW.current : LW.current) || "\n");
        const Zr = Wr && vW(jr ? null !== rW && void 0 !== rW ? rW : "index.ts" : ir),
          dr = [(0, xr.e)({
            jsx: !1,
            typescript: Zr
          }), Vr.g.highest(Vr.c.domEventHandlers({
            keydown: rr => "Escape" === rr.key ? (KW.current(), rr.stopPropagation(), !0) : (rr.stopPropagation(), !1)
          })), (0, mr.c)({
            override: [aW(rr, AW)],
            addToOptions: [CW]
          }), fr.o.fromClass(class {
            constructor(rr) {
              this.view = rr, this.timeout = null, this.scheduleParse()
            }
            update(rr) {
              (rr.docChanged || rr.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const rr = this.view.viewport.to;
                (0, tr.qb)(this.view.state, rr) || (0, tr.U)(this.view, rr, er) || this.scheduleParse()
              }), Ir))
            }
          }), ...Pr, Vr.c.lineWrapping, Vr.i.define({
            create: qW(rr, Hr, AW),
            update(Wr, or) {
              const mr = or.effects.some((rr => rr.is(TW)));
              return or.docChanged || or.selection || mr ? (QW(rr, AW, or.state.doc.toString()), qW(rr, Hr, AW)(or.state)) : Wr
            },
            provide: rr => Vr.s.computeN([rr], (Wr => Wr.field(rr)))
          }), (0, Vr.p)(HW(rr, AW)), (0, zr.e)(MW(Wr, rr, AW)), Vr.j.fromClass(class {
            constructor(rr) {
              this.view = rr, this.searchPanel = null
            }
            update(rr) {
              const Wr = rr.view.dom.querySelector(".cm-search");
              if (Wr !== this.searchPanel) {
                if (this.searchPanel = Wr, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (rr => {
                  "Escape" === rr.key && (0, Ur.e)(this.view), rr.stopPropagation()
                }))
              }
            }
          })];
        VW && !jr && dr.push(lW(Wr ? null !== ir && void 0 !== ir ? ir : Kr.f : zW.c, ZW));
        const Rr = BW.current;
        if (Rr && !jr) {
          dr.push(... function(rr, Wr, or, mr, xr) {
            let Vr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Zr = (0, Lr.z)(or),
              dr = fr.o.fromClass(class {
                constructor(rr) {
                  this.view = rr, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = kr.l.subscribe("codeCollab", (rr => {
                    rr.docKey === Zr && rr.type === Lr.d.Updates && (rr.updates ? this.applyUpdates(rr.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(rr) {
                  const Wr = JSON.parse(rr).map((rr => ({
                    clientID: rr.clientID,
                    changes: Ar.ChangeSet.fromJSON(rr.changes)
                  })));
                  Wr.length > 0 && (this.view.dispatch((0, Cr.i)(this.view.state, Wr)), xr && xr(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(rr) {
                  Vr && (rr.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const rr = (0, Cr.k)(this.view.state);
                  if (this.pushing || !rr.length) return;
                  const Wr = Date.now() - this.lastPushTime;
                  if (Wr < Gr) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Gr - Wr)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), cr);
                  const or = (0, Cr.h)(this.view.state),
                    xr = rr.map((rr => ({
                      clientID: rr.clientID,
                      changes: rr.changes.toJSON()
                    }))),
                    Vr = JSON.stringify(xr);
                  Vr.length <= Lr.h ? wr.gameBridge.send("sendCodeCollab", {
                    po: Lr.c.Push,
                    Ko: Zr,
                    Qo: or,
                    Co: Vr
                  }) : (0, hr.postJsonWithMetricsCookiesAndJsonResponse)(`${mr.gsUrl}/code/collab-push`, Or.j["collab-push"].toBuffer({
                    gameNameWithVariation: mr.gameNameWithVariation,
                    lobbyName: mr.lobbyName,
                    docKey: Zr,
                    version: or,
                    updates: Vr
                  }), {
                    retries: 0
                  }).catch((rr => {
                    console.error("[CodeCollab] HTTP push failed", rr)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const rr = (0, Cr.h)(this.view.state);
                  (0, hr.postJsonWithMetricsCookiesAndJsonResponse)(`${mr.gsUrl}/code/collab-pull`, Or.j["collab-pull"].toBuffer({
                    gameNameWithVariation: mr.gameNameWithVariation,
                    lobbyName: mr.lobbyName,
                    docKey: Zr,
                    fromVersion: rr
                  }), {
                    retries: 1
                  }).then((rr => {
                    this.destroyed || (rr.fullDoc ? kr.l.Un("codeCollabRejoin", {
                      docKey: Zr,
                      doc: rr.fullDoc,
                      version: rr.version
                    }) : this.applyUpdates(rr.updates))
                  })).catch((rr => {
                    console.error("[CodeCollab] Pull failed", rr)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const rr = Date.now();
                  if (rr - this.lastCursorSent < br) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), br)));
                  this.lastCursorSent = rr;
                  const Wr = this.view.state.selection.main;
                  wr.gameBridge.send("sendCodeCollab", {
                    po: Lr.c.Cursor,
                    Ko: Zr,
                    Oo: Wr.anchor,
                    ko: Wr.head
                  })
                }
                destroy() {
                  this.destroyed = !0, kr.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Cr.d)({
              startVersion: rr,
              clientID: Wr
            }), dr]
          }(gW, XW, Rr.docKey, Rr.httpConfig, (rr => {
            var Wr;
            null === (Wr = SW.current) || void 0 === Wr || Wr.call(SW, rr)
          }), Sr));
          const rr = function(rr, Wr) {
            const or = (0, Lr.z)(rr);
            return {
              extensions: [Tr],
              connect(rr) {
                if (Wr) {
                  const or = Wr.map((rr => Mr.of({
                    playerId: rr.playerId,
                    playerName: rr.playerName,
                    colour: rr.colour,
                    anchor: rr.anchor,
                    head: rr.head,
                    lastMoved: Date.now()
                  })));
                  or.length > 0 && rr.dispatch({
                    effects: or
                  })
                }
                const mr = kr.l.subscribe("codeCollab", (Wr => {
                    if (Wr.docKey === or)
                      if (Wr.type === Lr.d.RemoteCursor) rr.dispatch({
                        effects: Mr.of({
                          playerId: Wr.playerId,
                          playerName: Wr.playerName,
                          colour: Wr.colour,
                          anchor: Wr.anchor,
                          head: Wr.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Wr.type === Lr.d.Presence) {
                      const or = JSON.parse(Wr.peers),
                        mr = new Set(or.map((rr => rr.playerId))),
                        xr = rr.state.field(Tr),
                        Vr = [];
                      for (const [rr] of xr.cursors) mr.has(rr) || Vr.push(Jr.of(rr));
                      Vr.length > 0 && rr.dispatch({
                        effects: Vr
                      })
                    }
                  })),
                  xr = setInterval((() => {
                    rr.dom.isConnected ? rr.dispatch({
                      effects: qr.of(Date.now())
                    }) : clearInterval(xr)
                  }), vr);
                return () => {
                  kr.l.unsubscribe(mr), clearInterval(xr)
                }
              }
            }
          }(Rr.docKey, Rr.existingCursors);
          dr.push(...rr.extensions), pW.current = rr.connect
        } else pW.current = null;
        return dr
      }), [Wr, dW, Hr, gW, XW, AW, ir, jr, rW, Sr, VW, ZW]);
      if (!dW || !Yr && !jr) return (0, fW.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, fW.jsx)(Dr.d, {})
      });
      const hW = jr ? `plugin-${jr}-${null!==rW&&void 0!==rW?rW:"index.ts"}` : Yr ? `collab-${Yr.clientID}` : `local-${Wr}`;
      return (0, fW.jsx)(Vr.m, {
        value: jr ? null !== oW && void 0 !== oW ? oW : "" : or,
        onChange: dr,
        extensions: kW,
        className: "CodeEditorContent",
        theme: ur ? UW : "dark",
        editable: Sr && !jr,
        basicSetup: YW,
        onCreateEditor: rr => {
          var Wr;
          EW.current = rr, NW.current = null !== (Wr = null === Yr || void 0 === Yr ? void 0 : Yr.clientID) && void 0 !== Wr ? Wr : null, OW(rr), DW.current && DW.current(), pW.current && (DW.current = pW.current(rr))
        }
      }, hW)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);