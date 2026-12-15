export const id = 349;
export const ids = [349];
export const modules = {
  54420: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => Wy
    });
    var kO = EO(54429),
      LO = EO(54478),
      zO = EO(54480),
      nO = EO(58),
      dO = EO(74),
      BO = EO(54500),
      HO = EO(54508),
      QO = EO(7233),
      hO = EO(54513),
      VO = EO(2391),
      tO = EO(54516),
      gO = EO(54534),
      wO = EO.n(gO),
      bO = EO(54488),
      DO = EO(54493),
      UO = EO(1772),
      RO = EO(41539),
      KO = EO(709),
      cO = EO(4074),
      FO = EO(40599),
      fO = EO(1759),
      GO = EO(692),
      ZO = EO(1391),
      vO = EO(54584),
      JO = EO(54431),
      pO = EO(54439),
      mO = EO(2436),
      jO = EO(3244),
      sO = EO(24),
      oO = EO(1286);
    const iO = 1e4,
      lO = 250,
      TO = 250;
    var uO = EO(54454);
    const qO = 50,
      xO = 100;
    const NO = 2e3,
      IO = JO.K.define(),
      YO = JO.K.define(),
      XO = JO.K.define();
    class aO extends pO.r {
      constructor(OO, yO, EO) {
        super(), this.colour = OO, this.playerName = yO, this.showName = EO
      }
      toDOM() {
        const OO = document.createElement("span");
        OO.className = "cm-remote-cursor-wrapper", OO.style.borderLeftColor = this.colour;
        const yO = document.createElement("span");
        if (yO.className = "cm-remote-cursor", yO.style.borderLeftColor = this.colour, OO.appendChild(yO), this.showName) {
          const yO = document.createElement("span");
          yO.className = "cm-remote-cursor-name", yO.style.backgroundColor = this.colour, yO.textContent = this.playerName, OO.appendChild(yO)
        }
        return OO
      }
      eq(OO) {
        return this.colour === OO.colour && this.playerName === OO.playerName && this.showName === OO.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function CO(OO, yO) {
      const EO = [],
        kO = [];
      for (const [, nO] of OO) {
        const OO = yO - nO.lastMoved < NO;
        if (EO.push({
            pos: nO.head,
            decoration: pO.c.widget({
              widget: new aO(nO.colour, nO.playerName, OO),
              side: 1
            })
          }), nO.anchor !== nO.head) {
          const OO = Math.min(nO.anchor, nO.head),
            yO = Math.max(nO.anchor, nO.head);
          kO.push({
            from: OO,
            to: yO,
            decoration: pO.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${nO.colour}33`
              }
            })
          })
        }
      }
      const LO = new JO.z,
        zO = [];
      for (const nO of EO) zO.push({
        bias: 1,
        deco: nO.decoration,
        from: nO.pos,
        to: nO.pos
      });
      for (const nO of kO) zO.push({
        bias: 0,
        deco: nO.decoration,
        from: nO.from,
        to: nO.to
      });
      zO.sort(((OO, yO) => OO.from - yO.from || OO.deco.startSide - yO.deco.startSide || OO.bias - yO.bias));
      for (const nO of zO) LO.add(nO.from, nO.to, nO.deco);
      return LO.finish()
    }
    const PO = JO.M.define({
      create: () => ({
        cursors: new Map,
        ik: pO.c.none
      }),
      update(OO, yO) {
        let EO = OO.cursors,
          kO = !1;
        if (yO.docChanged) {
          const OO = new Map;
          for (const [kO, LO] of EO) OO.set(kO, {
            ...LO,
            anchor: yO.changes.mapPos(LO.anchor, 1),
            head: yO.changes.mapPos(LO.head, 1)
          });
          EO = OO, kO = !0
        }
        for (const LO of yO.effects)
          if (LO.is(IO)) {
            if (!Number.isInteger(LO.value.anchor) || !Number.isInteger(LO.value.head)) {
              console.warn(`Code Editor: ignored player ${LO.value.playerId}'s cursor at ${LO.value.anchor}-${LO.value.head}`);
              continue
            }
            const zO = yO.state.doc.length,
              nO = {
                ...LO.value,
                anchor: Math.min(LO.value.anchor, zO),
                head: Math.min(LO.value.head, zO)
              };
            EO === OO.cursors && (EO = new Map(EO)), EO.set(nO.playerId, nO), kO = !0
          } else LO.is(YO) ? EO.has(LO.value) && (EO === OO.cursors && (EO = new Map(EO)), EO.delete(LO.value), kO = !0) : LO.is(XO) && (kO = !0);
        return kO ? {
          cursors: EO,
          ik: CO(EO, Date.now())
        } : OO
      },
      provide: OO => pO.i.ik.from(OO, (OO => OO.ik))
    });
    const rO = JO.K.define(),
      WO = pO.c.mark({
        class: "CodeInsertFlash"
      }),
      AO = JO.M.define({
        create: () => pO.c.none,
        update(OO, yO) {
          let EO = OO.map(yO.changes);
          for (const kO of yO.effects) kO.is(rO) && (EO = kO.value ? pO.c.set(WO.range(kO.value.from, kO.value.to)) : pO.c.none);
          return EO
        },
        provide: OO => pO.i.ik.from(OO)
      }),
      eO = JO.M.define({
        create: () => !1,
        update: (OO, yO) => OO || void 0 !== yO.annotation(JO.U.userEvent) && !yO.annotation(JO.U.remote)
      }),
      SO = [AO, eO];

    function MO(OO) {
      return OO.field(eO)
    }
    const Oy = 3e4;

    function yy(OO, yO) {
      const EO = (0, nO.useRef)(null);
      (0, nO.useEffect)((() => {
        var OO;
        (null === (OO = EO.current) || void 0 === OO ? void 0 : OO.path) !== yO && (EO.current = null)
      }), [yO]);
      const kO = OO => {
        var kO;
        const LO = EO.current;
        if (null === OO || void 0 === OO || !OO.dom.isConnected || !LO || LO.path !== yO) return;
        EO.current = null;
        const {
          hh: nO
        } = LO;
        if (nO && null !== nO.text && performance.now() - nO.at < Oy) {
          const yO = function(OO, yO) {
            if (OO === yO) return null;
            const EO = Math.min(OO.length, yO.length);
            let kO = 0;
            for (; kO < EO && OO[kO] === yO[kO];) kO++;
            let LO = 0;
            for (; LO < EO - kO && OO[OO.length - 1 - LO] === yO[yO.length - 1 - LO];) LO++;
            return {
              from: kO,
              to: OO.length - LO,
              insert: yO.slice(kO, yO.length - LO)
            }
          }(OO.state.doc.toString(), nO.text);
          null !== yO && OO.dispatch({
            changes: yO,
            userEvent: nO.placed ? "input" : void 0
          })
        }
        const {
          doc: dO
        } = OO.state, BO = dO.line(Math.min(Math.max(LO.line, 1), dO.lines)), HO = BO.from + Math.min(null !== (kO = LO.column) && void 0 !== kO ? kO : 0, BO.length);
        OO.dispatch({
          selection: {
            anchor: HO
          },
          effects: zO.b.scrollIntoView(HO, {
            y: "center"
          }),
          userEvent: null !== nO && void 0 !== nO && nO.placed ? "select" : void 0
        }), !1 !== (null === nO || void 0 === nO ? void 0 : nO.focused) && OO.focus()
      };
      return (0, fO.g)("CodeEditorGoToLine", (yO => {
        EO.current = yO, kO(OO.current)
      })), (0, fO.g)("CodeEditorKeepEdits", (() => {
        const kO = OO.current;
        if (null === kO || !kO.dom.isConnected || null === yO) return;
        const {
          doc: LO,
          selection: zO
        } = kO.state, {
          head: nO
        } = zO.main, dO = LO.lineAt(nO), BO = {
          text: (0, vO.k)(kO.state).length > 0 ? LO.toString() : null,
          at: performance.now(),
          focused: kO.hasFocus,
          placed: MO(kO.state)
        };
        EO.current = {
          path: yO,
          line: dO.number,
          column: nO - dO.from,
          hh: BO
        }
      })), OO => {
        var LO;
        const zO = EO.current;
        !1 === (null === zO || void 0 === zO || null === (LO = zO.hh) || void 0 === LO ? void 0 : LO.focused) && zO.path === yO || OO.focus(), kO(OO)
      }
    }
    var Ey = EO(5019),
      ky = EO(1358);

    function Ly(OO, yO) {
      const {
        t: EO
      } = (0, ky.B)();
      (0, fO.g)("CodeEditorInsertText", (kO => {
        let {
          text: LO,
          focus: zO
        } = kO;
        const nO = OO.current,
          dO = null !== nO && void 0 !== nO && nO.dom.isConnected ? function(OO, yO) {
            if (!MO(OO)) return null;
            const {
              from: EO,
              to: kO
            } = OO.selection.main, LO = EO + yO.length;
            return {
              changes: {
                from: EO,
                to: kO,
                insert: yO
              },
              selection: {
                anchor: LO
              },
              effects: [pO.i.scrollIntoView(LO, {
                y: "center"
              }), rO.of({
                from: EO,
                to: LO
              })],
              userEvent: "input"
            }
          }(nO.state, LO) : null;
        null !== nO && null !== dO ? (nO.dispatch(dO), zO && nO.focus(), setTimeout((() => {
          nO.dom.isConnected && nO.dispatch({
            effects: rO.of(null)
          })
        }), 1500)) : (0, Ey.g)(LO).then((() => {
          yO({
            message: EO("codeEditorWorld:pickCopied", {
              coords: LO
            }),
            type: "success"
          })
        }), (OO => {
          console.error("Pick could not copy the coordinates", OO), yO({
            message: EO("codeEditorWorld:pickPlaceCursor", {
              coords: LO
            }),
            type: "warning"
          })
        }))
      }))
    }
    var zy = EO(54469);
    const ny = "#e45649",
      dy = "#383a42",
      By = "#696c77",
      Hy = "#986801",
      Qy = "#e5e5e6",
      hy = "#fafafa",
      Vy = "#eaeaeb",
      ty = "#526fff",
      gy = pO.i.theme({
        "&": {
          color: dy,
          backgroundColor: hy
        },
        ".cm-content": {
          caretColor: ty
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: ty
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: dy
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
          backgroundColor: hy,
          color: By,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Qy
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Vy
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Vy,
          borderBottomColor: Vy
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Qy,
            color: dy
          }
        }
      }, {
        dark: !1
      }),
      wy = uO.e.define([{
        tag: zy.o.keyword,
        color: "#a626a4"
      }, {
        tag: [zy.o.name, zy.o.deleted, zy.o.character, zy.o.propertyName, zy.o.macroName],
        color: ny
      }, {
        tag: [zy.o.function(zy.o.variableName), zy.o.labelName],
        color: "#4078f2"
      }, {
        tag: [zy.o.color, zy.o.constant(zy.o.name), zy.o.standard(zy.o.name)],
        color: Hy
      }, {
        tag: [zy.o.definition(zy.o.name), zy.o.separator],
        color: dy
      }, {
        tag: [zy.o.typeName, zy.o.className, zy.o.number, zy.o.changed, zy.o.annotation, zy.o.modifier, zy.o.self, zy.o.namespace],
        color: "#c18401"
      }, {
        tag: [zy.o.operator, zy.o.operatorKeyword, zy.o.url, zy.o.escape, zy.o.regexp, zy.o.link, zy.o.special(zy.o.string)],
        color: "#0184bc"
      }, {
        tag: [zy.o.meta, zy.o.comment],
        color: By
      }, {
        tag: zy.o.strong,
        fontWeight: "bold"
      }, {
        tag: zy.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: zy.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: zy.o.link,
        color: By,
        textDecoration: "underline"
      }, {
        tag: zy.o.heading,
        fontWeight: "bold",
        color: ny
      }, {
        tag: [zy.o.atom, zy.o.bool, zy.o.special(zy.o.variableName)],
        color: Hy
      }, {
        tag: [zy.o.processingInstruction, zy.o.string, zy.o.inserted],
        color: "#50a14f"
      }, {
        tag: zy.o.invalid,
        color: "#000000"
      }]),
      by = [gy, (0, uO.Z)(wy)];
    var Dy = EO(41621),
      Uy = EO(54592);
    const Ry = zO.j.define(),
      Ky = zO.n.define({
        create: () => !1,
        update(OO, yO) {
          for (const EO of yO.effects) EO.is(Ry) && (OO = EO.value);
          return OO
        }
      }),
      cy = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Fy(OO, yO) {
      return [Ky, zO.r.fromClass(class {
        constructor(OO) {
          this.view = OO, this.onDown = OO => {
            const yO = OO.target instanceof Element && null !== OO.target.closest(".cm-tooltip");
            0 !== OO.button || yO || this.view.state.field(Ky) || this.view.dispatch({
              effects: Ry.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ky) && this.view.dispatch({
              effects: Ry.of(!1)
            })
          }, OO.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), zO.w.compute(["selection", Ky], (EO => function(OO, yO, EO) {
        const kO = OO.selection.main;
        return kO.empty || OO.field(Ky) || OO.sliceDoc(kO.from, kO.to).trim().length < 2 ? null : {
          pos: kO.from,
          above: !0,
          create: OO => {
            const kO = document.createElement("div");
            kO.className = "CodeSelectionActions", kO.setAttribute("role", "toolbar"), kO.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: LO,
                label: zO
              }
              of cy) {
              if (!EO && "explain" !== LO) continue;
              const nO = document.createElement("button");
              nO.type = "button", nO.textContent = zO, "change" !== LO && (nO.title = Uy.d, nO.dataset.asksAi = "true"), nO.addEventListener("mousedown", (OO => {
                OO.preventDefault()
              })), nO.addEventListener("click", (() => {
                const EO = OO.state.selection.main;
                if (EO.empty) return;
                const kO = {
                  action: LO,
                  path: yO,
                  fromLine: OO.state.doc.lineAt(EO.from).number,
                  toLine: OO.state.doc.lineAt(EO.to > EO.from && OO.state.doc.lineAt(EO.to).from === EO.to ? EO.to - 1 : EO.to).number,
                  text: OO.state.sliceDoc(EO.from, EO.to)
                };
                sO.l.Bh("WorldCodeAiSelection", kO), OO.dispatch({
                  selection: {
                    anchor: EO.to
                  }
                })
              })), kO.appendChild(nO)
            }
            return {
              dom: kO
            }
          }
        }
      }(EO, OO, yO)))]
    }

    function fy(OO, yO, EO) {
      const kO = EO || "\n",
        LO = OO.getSourceFile(yO);
      (null === LO || void 0 === LO ? void 0 : LO.text) !== kO && (LO && OO.deleteFile(yO), OO.createFile(yO, kO))
    }
    const Gy = new WeakMap;

    function Zy(OO, yO) {
      let EO;
      const kO = new Map;
      return LO => {
        var zO, nO, dO;
        null === (zO = EO) || void 0 === zO || zO.disconnect(), EO = new Jy;
        const BO = EO.whenVisible,
          HO = OO.languageService.getCompletionsAtPosition(yO, LO.pos, {}),
          QO = OO.getSourceFile(yO);
        if (!HO) return {
          from: LO.pos,
          options: []
        };
        let hO = null !== (nO = null === (dO = HO.optionalReplacementSpan) || void 0 === dO ? void 0 : dO.start) && void 0 !== nO ? nO : LO.pos;
        if (!HO.optionalReplacementSpan) {
          const OO = LO.state.doc.sliceString(0, LO.pos);
          for (; hO > 0 && /[\w$]/.test(OO[hO - 1]);) hO--
        }
        const VO = HO.entries.filter((OO => OO.kind !== wO().ScriptElementKind.warning));
        return {
          from: hO,
          options: VO.map((EO => {
            var zO, nO, dO, HO;
            const VO = null !== (zO = null === (nO = EO.replacementSpan) || void 0 === nO ? void 0 : nO.start) && void 0 !== zO ? zO : hO,
              tO = EO.replacementSpan ? EO.replacementSpan.start + EO.replacementSpan.length : LO.pos,
              gO = null !== (dO = EO.insertText) && void 0 !== dO ? dO : EO.name;
            let bO;
            const DO = () => (bO || OO.getSourceFile(yO) !== QO || (bO = OO.languageService.getCompletionEntryDetails(yO, LO.pos, EO.name, {}, EO.source, {}, EO.data)), bO),
              UO = {
                label: EO.name,
                info: () => {
                  var OO;
                  const yO = wO().displayPartsToString(null === (OO = DO()) || void 0 === OO ? void 0 : OO.documentation);
                  return yO ? document.createTextNode(yO) : null
                },
                apply: OO => {
                  OO.dispatch({
                    changes: {
                      from: VO,
                      to: tO,
                      insert: gO
                    },
                    selection: {
                      anchor: VO + gO.length
                    }
                  })
                }
              };
            return Gy.set(UO, {
              details: DO,
              whenVisible: BO,
              knownType: kO,
              typeKey: `${EO.name}\0${null!==(HO=EO.source)&&void 0!==HO?HO:""}`
            }), UO
          }))
        }
      }
    }
    const vy = {
      position: 80,
      render(OO) {
        const yO = Gy.get(OO);
        if (!yO) return null;
        const EO = document.createElement("span");
        return EO.className = "cm-completionDetail", EO.textContent = yO.knownType.get(yO.typeKey) || "\xa0", yO.whenVisible(EO, (() => {
          const OO = yO.details();
          if (OO) {
            const kO = wO().displayPartsToString(OO.displayParts);
            yO.knownType.set(yO.typeKey, kO), EO.textContent = kO || "\xa0"
          }
        })), EO
      }
    };
    class Jy {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((OO => {
          for (const kO of OO) {
            var yO, EO;
            if (kO.isIntersecting) null === (yO = this.observer) || void 0 === yO || yO.unobserve(kO.target), null === (EO = this.callbacks.get(kO.target)) || void 0 === EO || EO()
          }
        })), this.whenVisible = (OO, yO) => {
          this.observer ? (this.callbacks.set(OO, yO), this.observer.observe(OO)) : yO()
        }
      }
      disconnect() {
        var OO;
        null === (OO = this.observer) || void 0 === OO || OO.disconnect()
      }
    }
    var py = EO(1265);
    const my = new Set(["(", "{", "[", "<"]),
      jy = new Set([")", "}", "]", ">"]),
      sy = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function oy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function EO(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = [];
        for (const LO of OO) {
          let OO;
          OO = "punctuation" === LO.kind ? sy.text : "parameterName" === LO.kind ? sy.parameterName : yO, kO.push({
            str: LO.text,
            style: {
              color: OO,
              opacity: EO ? .5 : void 0
            }
          })
        }
        return kO
      }
      const kO = [];
      if (kO.push(...EO(OO.prefixDisplayParts, sy.text)), OO.parameters.length > 0) {
        kO.push("\n");
        for (let LO = 0; LO < OO.parameters.length; LO++) {
          const zO = OO.parameters[LO];
          kO.push("\t"), kO.push(...EO(zO.displayParts, sy.parameter, null !== yO && LO !== yO)), kO.push("\n")
        }
      }
      return kO.push(...EO(OO.suffixDisplayParts, sy.suffix)), OO.documentation && (kO.push("\n\n"), kO.push(...EO(OO.documentation, sy.docs))), kO
    }
    var iy = function(OO) {
      return OO[OO.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", OO[OO.DuplicateIdentifier = 2300] = "DuplicateIdentifier", OO
    }(iy || {});
    const ly = new Set([iy.DuplicateIdentifier]),
      Ty = new Set([iy.VariableDefinedElsewhere]),
      uy = new Set([]),
      qy = "/index.js";

    function xy(OO) {
      return "/" + OO
    }

    function Ny(OO) {
      return !!OO && ((0, cO.o)(OO) || (0, cO.k)(OO))
    }

    function Iy(OO, yO, EO) {
      return () => {
        let kO = [...yO.languageService.getSemanticDiagnostics(EO), ...yO.languageService.getSyntacticDiagnostics(EO)];
        return kO = kO.filter((OO => !(0, GO.C)(OO.start) && !(0, GO.C)(OO.length) && !ly.has(OO.code))), OO || (kO = kO.filter((OO => !Ty.has(OO.code)))), kO.map((OO => ({
          from: OO.start,
          to: OO.start + OO.length,
          message: "string" === typeof OO.messageText ? OO.messageText : OO.messageText.messageText,
          severity: uy.has(OO.code) ? "warning" : "error"
        })))
      }
    }

    function Yy(OO) {
      return yO => {
        const EO = document.createElement("div");
        EO.className = "CodeEditorTooltip";
        let kO = !1;
        return queueMicrotask((() => {
          kO || (dO.render((0, py.jsx)(VO.b, {
            text: OO
          }), EO), yO.requestMeasure())
        })), {
          dom: EO,
          destroy() {
            kO = !0, queueMicrotask((() => {
              dO.unmountComponentAtNode(EO)
            }))
          }
        }
      }
    }

    function Xy(OO, yO, EO) {
      return kO => {
        var LO;
        if (!yO) return [];
        const zO = null === (LO = kO.selection.zV[0]) || void 0 === LO ? void 0 : LO.head;
        if (void 0 === zO) return [];
        const nO = OO.languageService.getSignatureHelpItems(EO, zO, {});
        if (!nO || !nO.items.length) return [];
        const dO = nO.applicableSpan.start - nO.items[0].prefixDisplayParts.map((OO => OO.text)).join("").length,
          BO = nO.applicableSpan.start,
          HO = kO.doc.lineAt(zO),
          QO = HO.from,
          hO = Math.min(HO.to, zO);
        let VO, tO;
        return dO < QO ? (VO = QO, tO = hO) : (VO = dO, tO = BO), [{
          pos: VO,
          end: tO,
          above: !1,
          create: Yy(oy(nO.items[0], nO.argumentIndex))
        }]
      }
    }

    function ay(OO, yO) {
      return (EO, kO, LO) => {
        const zO = OO.languageService.getQuickInfoAtPosition(yO, kO);
        if (!zO) return [];
        const nO = zO.textSpan.start,
          dO = zO.textSpan.start + zO.textSpan.length;
        if (kO < nO || kO >= dO) return [];
        if (zO.kind === wO().ScriptElementKind.memberFunctionElement || zO.kind === wO().ScriptElementKind.variableElement && "declare" === zO.kindModifiers) {
          const OO = zO.displayParts.findIndex((OO => "space" === OO.kind)); - 1 !== OO && (zO.displayParts = zO.displayParts.slice(OO));
          const yO = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            EO = zO.displayParts.findIndex((OO => "punctuation" === OO.kind && "(" === OO.text)); - 1 !== EO && (yO.prefixDisplayParts = zO.displayParts.slice(0, EO + 1), zO.displayParts = zO.displayParts.slice(EO + 1));
          const kO = zO.displayParts.findLastIndex((OO => "punctuation" === OO.kind && ")" === OO.text)); - 1 !== kO && (yO.suffixDisplayParts = zO.displayParts.slice(kO), zO.displayParts = zO.displayParts.slice(0, kO));
          let LO = 0,
            BO = [];
          for (const nO of zO.displayParts)
            if (my.has(nO.text) ? LO++ : jy.has(nO.text) && LO--, "lineBreak" !== nO.kind) {
              if ("space" === nO.kind) {
                if (0 === BO.length) continue;
                BO.push({
                  kind: "space",
                  text: " "
                })
              } else BO.push(nO);
              0 === LO && "," === nO.text && (yO.parameters.push({
                displayParts: BO
              }), BO = [])
            } return BO.length > 0 && yO.parameters.push({
            displayParts: BO
          }), yO.documentation = zO.documentation, [{
            pos: nO,
            end: dO,
            above: !0,
            create: Yy(oy(yO))
          }]
        }
        const BO = [];
        for (const OO of zO.displayParts) BO.push({
          str: OO.text,
          style: {
            color: sy.text
          }
        });
        if (zO.documentation) {
          BO.push("\n\n");
          for (const OO of zO.documentation) BO.push({
            str: OO.text,
            style: {
              color: sy.docs
            }
          })
        }
        return [{
          pos: nO,
          end: dO,
          above: !0,
          create: Yy(BO)
        }]
      }
    }
    const Cy = {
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
      semicolons: wO().SemicolonPreference.Insert
    };
    const Py = zO.j.define(),
      ry = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Wy(OO) {
      let {
        isLobbyCode: yO,
        code: EO,
        onChange: dO,
        canEditCode: VO,
        setTemporaryMessage: gO,
        onEscape: GO,
        showTooltips: aO,
        lightMode: CO,
        collabState: rO,
        onRemoteDocChange: WO,
        files: AO,
        activePath: eO,
        pluginName: MO,
        pluginFile: Oy,
        pluginSource: Ey,
        setActiveDocReplacer: ky,
        showAiHints: zy,
        canAiChangeCode: ny = VO
      } = OO;
      const [dy, By] = (0, nO.useState)(null), Hy = null === rO || void 0 === rO ? void 0 : rO.version, Qy = null === rO || void 0 === rO ? void 0 : rO.clientID, hy = (0, nO.useRef)({
        isLobbyCode: yO,
        files: AO,
        code: EO,
        activePath: eO
      }), Vy = (0, nO.useRef)(WO);
      Vy.current = WO;
      const ty = (0, nO.useRef)(null),
        gy = (0, nO.useRef)(rO);
      gy.current = rO;
      const wy = (0, nO.useRef)(null),
        Uy = (0, nO.useRef)(null),
        Ry = (0, nO.useRef)(null),
        Ky = (0, nO.useRef)(GO);
      Ky.current = GO;
      const cy = (0, nO.useRef)(EO);
      cy.current = EO;
      const Gy = (0, nO.useRef)(Ey);
      Gy.current = Ey;
      const Jy = function(OO, yO, EO, kO) {
        return EO ? `/plugin-preview/${EO}/${null!==kO&&void 0!==kO?kO:"index.ts"}` : OO ? xy(null !== yO && void 0 !== yO ? yO : KO.g) : qy
      }(yO, eO, MO, Oy);
      (0, nO.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: OO,
            files: yO,
            code: EO,
            activePath: kO
          } = hy.current, LO = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: wO().ModuleKind.ESNext,
            moduleResolution: wO().ModuleResolutionKind.Bundler,
            target: wO().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(RO.h).map((OO => [OO.specifier, [OO.typesVfsPath]])))
            }
          }, zO = new Map, nO = [];
          if (OO) {
            const OO = null !== yO && void 0 !== yO ? yO : {
              [KO.g]: EO || "\n"
            };
            for (const [yO, EO] of Object.entries(OO)) {
              const OO = xy(yO);
              zO.set(OO, EO || "\n"), nO.push(OO)
            }
            const LO = xy(null !== kO && void 0 !== kO ? kO : KO.g);
            zO.has(LO) ? zO.set(LO, EO || "\n") : (zO.set(LO, EO || "\n"), nO.push(LO)), zO.set("/node_modules/@bloxd/index.d.ts", QO.default), nO.push("/node_modules/@bloxd/index.d.ts");
            for (const yO of Object.values(RO.h)) {
              zO.set(yO.typesVfsPath, yO.types), nO.push(yO.typesVfsPath);
              for (const [OO, EO] of Object.entries(yO.files)) {
                const kO = `/plugin-preview/${yO.name}/${OO}`;
                zO.set(kO, EO || "\n"), nO.push(kO)
              }
            }
          } else zO.set(qy, EO || "\n"), nO.push(qy);
          zO.set("/globals.d.ts", OO ? HO.e : BO.b), zO.set("/lib.d.ts", hO.d), nO.push("/globals.d.ts", "/lib.d.ts");
          const dO = tO.c(zO),
            VO = tO.e(dO, nO, wO(), LO);
          By({
            mh: VO,
            fsMap: zO
          })
        }()
      }), []), (0, nO.useEffect)((() => {
        var OO, kO;
        if (!dy || !yO) return;
        const {
          mh: LO,
          fsMap: zO
        } = dy;
        if (function(OO, yO, EO) {
            const kO = new Set;
            for (const [LO, zO] of Object.entries(EO)) {
              const EO = xy(LO);
              kO.add(EO);
              const nO = zO || "\n";
              yO.get(EO) !== nO && (yO.set(EO, nO), fy(OO, EO, nO))
            }
            for (const LO of [...yO.keys()]) "/globals.d.ts" === LO || "/lib.d.ts" === LO || LO.startsWith("/node_modules/") || LO.startsWith("/plugin-preview/") || kO.has(LO) || (yO.delete(LO), OO.getSourceFile(LO) && OO.deleteFile(LO))
          }(LO, zO, null !== AO && void 0 !== AO ? AO : {
            [KO.g]: EO || "\n"
          }), MO) return void fy(LO, Jy, Ey || "\n");
        const nO = null !== (OO = null === (kO = ty.current) || void 0 === kO ? void 0 : kO.state.doc.toString()) && void 0 !== OO ? OO : EO;
        fy(LO, Jy, nO || "\n")
      }), [AO, eO, dy, MO, Ey, Jy, EO, yO]), (0, nO.useEffect)((() => {
        if (!dy) return;
        const {
          mh: OO
        } = dy;
        fy(OO, Jy, (MO ? Ey : EO) || "\n")
      }), [EO, MO, Ey, Jy, dy]), (0, nO.useEffect)((() => () => {
        Uy.current && (Uy.current(), Uy.current = null)
      }), []), (0, nO.useEffect)((() => (ky(((OO, yO) => {
        if (MO) return !1;
        const EO = ty.current,
          kO = gy.current,
          LO = kO ? (0, cO.x)(kO.docKey) : null;
        if (!EO || !kO || wy.current !== kO.clientID || OO !== LO) return !1;
        const zO = EO.state.doc.toString();
        return zO !== yO && EO.dispatch({
          changes: {
            from: 0,
            to: zO.length,
            insert: yO
          }
        }), !0
      })), () => {
        ty.current = null, wy.current = null, ky(null)
      })), [ky, MO]);
      const my = yO ? MO ? null : null !== eO && void 0 !== eO ? eO : KO.g : Dy.e,
        jy = yy(ty, my);
      Ly(ty, gO), (0, fO.g)("FormatCode", (() => {
        if (!dy || !ty.current || MO) return;
        const {
          mh: OO,
          fsMap: EO
        } = dy, kO = OO.getSourceFile(Jy).getFullText();
        let LO = 0;
        if (yO && AO)
          for (const [yO, dO] of Object.entries(AO)) yO !== (null !== eO && void 0 !== eO ? eO : KO.g) && (LO += dO.length);
        const zO = function(OO, yO, EO, kO, LO) {
          const zO = OO.languageService.getFormattingEditsForDocument(kO, Cy);
          if (!zO.length) return ZO.e.error("Code is already formatted.");
          zO.sort(((OO, yO) => yO.span.start - OO.span.start));
          let nO = OO.getSourceFile(kO).getFullText();
          for (const dO of zO) nO = nO.slice(0, dO.span.start) + dO.od + nO.slice(dO.span.start + dO.span.length);
          return nO !== (EO ? (0, FO.n)(nO, LO) : (0, FO.k)(nO)) ? ZO.e.error("Formatting the code will go beyond the character limit.") : ZO.e.value(nO)
        }(OO, 0, yO, Jy, LO);
        if (zO.isError()) return void gO({
          message: zO.asError().message,
          type: "warning"
        });
        const nO = zO.getValue();
        nO && (ty.current.dispatch({
          changes: {
            from: 0,
            to: kO.length,
            insert: nO
          },
          selection: {
            anchor: nO.length
          }
        }), fy(OO, Jy, nO), dO(nO))
      }));
      const sy = (0, nO.useMemo)((() => {
        if (!dy) return [];
        const {
          mh: OO,
          fsMap: EO
        } = dy;
        ! function(OO, yO, EO, kO) {
          if (OO.getSourceFile(EO)) return;
          const LO = kO || "\n";
          yO.set(EO, LO), OO.createFile(EO, LO)
        }(OO, EO, Jy, (MO ? Gy.current : cy.current) || "\n");
        const nO = yO && Ny(MO ? null !== Oy && void 0 !== Oy ? Oy : "index.ts" : eO),
          dO = [(0, LO.d)({
            jsx: !1,
            typescript: nO
          }), zO.f.highest(zO.b.domEventHandlers({
            keydown: OO => (OO.stopPropagation(), !1)
          })), zO.f.lowest(zO.b.domEventHandlers({
            keydown: OO => "Escape" === OO.key && (Ky.current(), !0)
          })), (0, kO.c)({
            override: [Zy(OO, Jy)],
            addToOptions: [vy]
          }), pO.q.fromClass(class {
            constructor(OO) {
              this.view = OO, this.timeout = null, this.scheduleParse()
            }
            update(OO) {
              (OO.docChanged || OO.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const OO = this.view.viewport.to;
                (0, uO.$)(this.view.state, OO) || (0, uO.I)(this.view, OO, qO) || this.scheduleParse()
              }), xO))
            }
          }), ...SO, zO.b.lineWrapping, zO.n.define({
            create: Xy(OO, aO, Jy),
            update(yO, EO) {
              const kO = EO.effects.some((OO => OO.is(Py)));
              return EO.docChanged || EO.selection || kO ? (fy(OO, Jy, EO.state.doc.toString()), Xy(OO, aO, Jy)(EO.state)) : yO
            },
            provide: OO => zO.w.computeN([OO], (yO => yO.field(OO)))
          }), (0, zO.t)(ay(OO, Jy)), (0, DO.d)(Iy(yO, OO, Jy)), zO.r.fromClass(class {
            constructor(OO) {
              this.view = OO, this.searchPanel = null
            }
            update(OO) {
              const yO = OO.view.dom.querySelector(".cm-search");
              if (yO !== this.searchPanel) {
                if (this.searchPanel = yO, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (OO => {
                  "Escape" === OO.key && (0, bO.d)(this.view), OO.stopPropagation()
                }))
              }
            }
          })];
        zy && !MO && dO.push(Fy(yO ? null !== eO && void 0 !== eO ? eO : KO.g : Dy.e, ny));
        const BO = gy.current;
        if (BO && !MO) {
          dO.push(... function(OO, yO, EO, kO, LO) {
            let zO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const nO = (0, cO.x)(EO),
              dO = pO.q.fromClass(class {
                constructor(OO) {
                  this.view = OO, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = sO.l.subscribe("codeCollab", (OO => {
                    OO.docKey === nO && OO.type === cO.e.Updates && (OO.updates ? this.applyUpdates(OO.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(OO) {
                  const yO = JSON.parse(OO).map((OO => ({
                    clientID: OO.clientID,
                    changes: JO.ChangeSet.fromJSON(OO.changes)
                  })));
                  yO.length > 0 && (this.view.dispatch((0, vO.g)(this.view.state, yO)), LO && LO(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(OO) {
                  zO && (OO.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const OO = (0, vO.k)(this.view.state);
                  if (this.pushing || !OO.length) return;
                  const yO = Date.now() - this.lastPushTime;
                  if (yO < TO) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), TO - yO)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), iO);
                  const EO = (0, vO.c)(this.view.state),
                    LO = OO.map((OO => ({
                      clientID: OO.clientID,
                      changes: OO.changes.toJSON()
                    }))),
                    zO = JSON.stringify(LO);
                  zO.length <= cO.g ? mO.gameBridge.send("sendCodeCollab", {
                    gz: cO.d.Push,
                    wz: nO,
                    bz: EO,
                    Rz: zO
                  }) : (0, oO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.gsUrl}/code/collab-push`, jO.n["collab-push"].toBuffer({
                    gameNameWithVariation: kO.gameNameWithVariation,
                    lobbyName: kO.lobbyName,
                    docKey: nO,
                    version: EO,
                    updates: zO
                  }), {
                    retries: 0
                  }).catch((OO => {
                    console.error("[CodeCollab] HTTP push failed", OO)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const OO = (0, vO.c)(this.view.state);
                  (0, oO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.gsUrl}/code/collab-pull`, jO.n["collab-pull"].toBuffer({
                    gameNameWithVariation: kO.gameNameWithVariation,
                    lobbyName: kO.lobbyName,
                    docKey: nO,
                    fromVersion: OO
                  }), {
                    retries: 1
                  }).then((OO => {
                    this.destroyed || (OO.fullDoc ? sO.l.Bh("codeCollabRejoin", {
                      docKey: nO,
                      doc: OO.fullDoc,
                      version: OO.version
                    }) : this.applyUpdates(OO.updates))
                  })).catch((OO => {
                    console.error("[CodeCollab] Pull failed", OO)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const OO = Date.now();
                  if (OO - this.lastCursorSent < lO) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), lO)));
                  this.lastCursorSent = OO;
                  const yO = this.view.state.selection.main;
                  mO.gameBridge.send("sendCodeCollab", {
                    gz: cO.d.Cursor,
                    wz: nO,
                    fz: yO.anchor,
                    Gz: yO.head
                  })
                }
                destroy() {
                  this.destroyed = !0, sO.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, vO.b)({
              startVersion: OO,
              clientID: yO
            }), dO]
          }(Hy, Qy, BO.docKey, BO.httpConfig, (OO => {
            var yO;
            null === (yO = Vy.current) || void 0 === yO || yO.call(Vy, OO)
          }), VO));
          const OO = function(OO, yO) {
            const EO = (0, cO.x)(OO);
            return {
              extensions: [PO],
              connect(OO) {
                if (yO) {
                  const EO = yO.map((OO => IO.of({
                    playerId: OO.playerId,
                    playerName: OO.playerName,
                    colour: OO.colour,
                    anchor: OO.anchor,
                    head: OO.head,
                    lastMoved: Date.now()
                  })));
                  EO.length > 0 && OO.dispatch({
                    effects: EO
                  })
                }
                const kO = sO.l.subscribe("codeCollab", (yO => {
                    if (yO.docKey === EO)
                      if (yO.type === cO.e.RemoteCursor) OO.dispatch({
                        effects: IO.of({
                          playerId: yO.playerId,
                          playerName: yO.playerName,
                          colour: yO.colour,
                          anchor: yO.anchor,
                          head: yO.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (yO.type === cO.e.Presence) {
                      const EO = JSON.parse(yO.peers),
                        kO = new Set(EO.map((OO => OO.playerId))),
                        LO = OO.state.field(PO),
                        zO = [];
                      for (const [OO] of LO.cursors) kO.has(OO) || zO.push(YO.of(OO));
                      zO.length > 0 && OO.dispatch({
                        effects: zO
                      })
                    }
                  })),
                  LO = setInterval((() => {
                    OO.dom.isConnected ? OO.dispatch({
                      effects: XO.of(Date.now())
                    }) : clearInterval(LO)
                  }), NO);
                return () => {
                  sO.l.unsubscribe(kO), clearInterval(LO)
                }
              }
            }
          }(BO.docKey, BO.existingCursors);
          dO.push(...OO.extensions), Ry.current = OO.connect
        } else Ry.current = null;
        return dO
      }), [yO, dy, aO, Hy, Qy, Jy, eO, MO, Oy, VO, zy, ny]);
      if (!dy || !rO && !MO) return (0, py.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, py.jsx)(UO.d, {})
      });
      const oy = MO ? `plugin-${MO}-${null!==Oy&&void 0!==Oy?Oy:"index.ts"}` : rO ? `collab-${rO.clientID}` : `local-${yO}`;
      return (0, py.jsx)(zO.s, {
        value: MO ? null !== Ey && void 0 !== Ey ? Ey : "" : EO,
        onChange: dO,
        extensions: sy,
        className: "CodeEditorContent",
        theme: CO ? by : "dark",
        editable: VO && !MO,
        basicSetup: ry,
        onCreateEditor: OO => {
          var yO;
          ty.current = OO, wy.current = null !== (yO = null === rO || void 0 === rO ? void 0 : rO.clientID) && void 0 !== yO ? yO : null, jy(OO), Uy.current && Uy.current(), Ry.current && (Uy.current = Ry.current(OO))
        }
      }, oy)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);