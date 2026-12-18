export const id = 345;
export const ids = [345];
export const modules = {
  43598: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => LP
    });
    Ne(7968), Ne(9676), Ne(9653);
    var Me = Ne(64),
      qe = Ne(1535),
      ye = Ne(7868),
      Ye = Ne(1874),
      te = Ne(1982),
      le = Ne(2028),
      se = Ne(1974),
      Qe = Ne(2058),
      xe = Ne(9672),
      Re = Ne(7958),
      Le = Ne(9692),
      me = Ne(1623),
      he = Ne(1838),
      ue = Ne(1458),
      He = Ne(1373),
      Xe = Ne.n(He),
      de = Ne(9709),
      Ve = Ne(5060),
      Fe = Ne(2327),
      Se = Ne(7266),
      Ze = Ne(9968),
      je = Ne(9714);
    const Ke = 120;

    function ze(ee) {
      return ee.replace(/-/g, " ")
    }

    function We(ee, Pe) {
      const Ne = [
        [],
        [],
        []
      ];
      for (const Me of ee) {
        const ee = ze(Me.toLowerCase()),
          qe = ee.indexOf(Pe); - 1 !== qe && Ne[ee === Pe ? 0 : 0 === qe || " " === ee[qe - 1] ? 1 : 2].push(Me)
      }
      return Ne
    }
    var ke = Ne(1411);
    const De = 40,
      Je = (0, Me.memo)((function(ee) {
        let {
          name: Pe,
          assets: Ne,
          picked: Me,
          onPick: qe
        } = ee;
        const ye = (0, de.m)(Pe) ? ze(Pe) : Pe;
        return (0, ke.jsx)("button", {
          type: "button",
          className: Xe()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: Me
          }),
          title: ye,
          "aria-label": ye,
          "aria-pressed": Me,
          onClick: () => {
            qe(Pe)
          },
          children: (0, ke.jsx)(Ze.e, {
            name: Pe,
            assets: Ne
          })
        })
      }));

    function ve(ee) {
      let {
        names: Pe,
        assets: Ne,
        picked: Me,
        onPick: qe
      } = ee;
      const ye = (0, Se.b)();
      return (0, ke.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (ye ? Pe : Pe.slice(0, De)).map((ee => (0, ke.jsx)(Je, {
          name: ee,
          assets: Ne,
          picked: ee === Me,
          onPick: qe
        }, ee)))
      })
    }

    function pe(ee) {
      let {
        picked: Pe,
        assets: Ne,
        onPick: ye
      } = ee;
      const {
        t: Ye
      } = (0, qe.D)(), [te, le] = (0, Me.useState)((() => (0, de.m)(Pe) ? "symbols" : "items")), [se, Qe] = (0, Me.useState)(""), xe = function(ee) {
        return ze(ee.toLowerCase()).replace(/\s+/g, " ").trim()
      }(se), Re = "" !== xe, {
        shown: Le,
        total: me
      } = (0, Me.useMemo)((() => function(ee, Pe) {
        if ("" === Pe) {
          const Pe = "items" === ee ? (0, de.e)() : je.h;
          return {
            shown: "items" === ee ? Pe.slice(0, Ke) : Pe,
            total: Pe.length
          }
        }
        const Ne = We((0, de.e)(), Pe),
          Me = We(je.h, Pe),
          qe = [];
        let ye = Ke;
        for (let Ye = 0; Ye < Ne.length; Ye++) {
          const ee = Ne[Ye].slice(0, ye);
          ye -= ee.length, qe.push(...Me[Ye], ...ee)
        }
        return {
          shown: qe,
          total: Ne.flat().length + Me.flat().length
        }
      }(te, xe)), [te, xe]), he = (0, Me.useMemo)((() => [{
        value: "items",
        label: Ye("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: Ye("creatorMonetise:iconKind_symbols")
      }]), [Ye]);
      return (0, ke.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, ke.jsx)(Fe.b, {
          className: "CreatorProductIconSearch",
          placeholderText: Ye("creatorMonetise:iconSearch"),
          ariaLabel: Ye("creatorMonetise:iconSearch"),
          onValueChange: Qe,
          enterKeyHint: "search",
          passEscape: !0
        }), !Re && (0, ke.jsx)(Ve.d, {
          className: "CreatorProductIconKind",
          options: he,
          value: te,
          onChange: le,
          ariaLabel: Ye("creatorMonetise:iconKindLabel")
        }), 0 === me && (0, ke.jsx)("div", {
          className: "CreatorProductIconNote",
          children: Ye("creatorMonetise:iconNone")
        }), (0, ke.jsx)(ve, {
          names: Le,
          assets: Ne,
          picked: Pe,
          onPick: ye
        }, Re ? `search:${xe}` : te), Le.length < me && (0, ke.jsx)("div", {
          className: "CreatorProductIconNote",
          children: Ye(Re ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Le.length,
            total: me.toLocaleString()
          })
        })]
      })
    }
    var Ae = Ne(9700),
      ne = Ne(8004),
      Ue = Ne(797),
      we = Ne(4169),
      Ee = Ne(5398),
      Te = Ne(5437);

    function oe(ee) {
      let {
        code: Pe
      } = ee;
      const {
        t: Ne
      } = (0, qe.D)(), [ye, te] = (0, Te.k)(), le = (0, Me.useRef)(null), se = Ne(ye ? "general:copied" : "general:copy");
      return (0, ke.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, ke.jsx)("pre", {
          ref: le,
          className: "CodeSnippetText",
          children: Pe
        }), (0, ke.jsx)("button", {
          type: "button",
          className: Xe()("CodeSnippetCopy", {
            CodeSnippetCopied: ye
          }),
          title: se,
          "aria-label": se,
          onClick: () => {
            (0, Ee.h)(Pe).then(te, (ee => {
              console.error("Failed to copy a code snippet", ee), document.getSelection().selectAllChildren(le.current)
            }))
          },
          children: (0, ke.jsx)(Ye.b, {
            name: ye ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var ge = Ne(9945);
    const Ge = {
      product: {
        promptMethod: "api.promptProductPurchase",
        callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
        idParam: "productId"
      },
      membership: {
        promptMethod: "api.promptMembershipPurchase",
        callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
        idParam: "membershipId"
      }
    };

    function re(ee, Pe, Ne) {
      const Me = JSON.stringify(Pe),
        {
          promptMethod: qe,
          callback: ye,
          idParam: Ye
        } = Ge[ee];
      return [`// ${Ne.prompt}`, `// ${qe}(playerId, ${Me})`, "", ye, `\tif (${Ye} === ${Me}) {`, `\t\t// ${Ne.grant}`, "\t}", "}"].join("\n")
    }

    function Be(ee) {
      let {
        kind: Pe,
        sku: Ne
      } = ee;
      const {
        t: Me
      } = (0, qe.D)();
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)(oe, {
          code: re(Pe, Ne, {
            prompt: Me(`creatorMonetise:codePrompt_${Pe}`),
            grant: Me(`creatorMonetise:codeGrant_${Pe}`)
          })
        }), (0, ke.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: ge.g,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: ee => {
            (0, we.d)(ee, `${Ue.c}${ge.g}`)
          },
          children: [Me("creatorMonetise:codeExample"), (0, ke.jsx)(Ye.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var Ce = Ne(9984),
      fe = Ne(9976);

    function Ie(ee) {
      let {
        kind: Pe,
        product: Ne,
        form: ye,
        assets: te,
        skuFollowsName: le,
        showCode: Qe,
        problemOf: xe,
        update: Re,
        showProblem: me,
        onSkuTyped: he,
        onPickIcon: ue
      } = ee;
      const {
        t: He
      } = (0, qe.D)(), Xe = (0, Me.useRef)(null), de = null === Ne, Ve = "membership" === Pe && null != (null === Ne || void 0 === Ne ? void 0 : Ne.live), Se = xe("icon");
      return (0, ke.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Ne && (0, ke.jsx)(Ce.i, {
          product: Ne
        }), (0, ke.jsxs)("div", {
          className: "CreatorProductEditorTop",
          children: [(0, ke.jsxs)(se.Z, {
            className: "CreatorProductEditorIcon",
            ariaLabel: He("creatorMonetise:iconChange"),
            onClick: ue,
            children: [(0, ke.jsx)(Ze.e, {
              name: ye.icon,
              assets: te
            }), (0, ke.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, ke.jsx)(Ye.b, {
                name: "pen"
              })
            })]
          }), (0, ke.jsx)(ne.f, {
            label: He("creatorMonetise:nameLabel"),
            problem: xe("name"),
            children: (0, ke.jsx)(Fe.b, {
              className: "CreatorProductEditorInput",
              defaultValue: ye.name,
              maxLength: Le.o,
              placeholderText: He(`creatorMonetise:namePlaceholder_${Pe}`),
              onValueChange: ee => {
                if (!le) return void Re({
                  name: ee
                });
                const Pe = (0, Ae.m)(ee);
                Xe.current && (Xe.current.value = Pe), Re({
                  name: ee,
                  sku: Pe
                })
              },
              onBlur: () => {
                me("name")
              }
            })
          })]
        }), null !== Se && (0, ke.jsx)(ne.f, {
          problem: Se
        }), (0, ke.jsx)(ne.f, {
          label: He(`creatorMonetise:descriptionLabel_${Pe}`),
          caption: ye.description.length >= .75 * Le.e ? `${ye.description.length} / ${Le.e}` : void 0,
          problem: xe("description"),
          children: (0, ke.jsx)(Fe.b, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: ye.description,
            maxLength: Le.e,
            placeholderText: He(`creatorMonetise:descriptionPlaceholder_${Pe}`),
            onValueChange: ee => {
              Re({
                description: ee
              })
            },
            onBlur: () => {
              me("description")
            }
          })
        }), (0, ke.jsx)(ie, {
          kind: Pe,
          price: ye.price,
          locked: Ve,
          problem: xe("price"),
          onChange: ee => {
            Re({
              price: ee
            })
          },
          onBlur: () => {
            me("price")
          }
        }), (0, ke.jsxs)(ne.f, {
          label: He("creatorMonetise:skuLabel"),
          caption: de ? He("creatorMonetise:skuHint") : void 0,
          problem: xe("sku"),
          children: [de && (0, ke.jsx)(Fe.b, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: Xe,
            defaultValue: ye.sku,
            maxLength: Le.w,
            placeholderText: "membership" === Pe ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: ee => {
              he(), Re({
                sku: ee
              })
            },
            onBlur: () => {
              me("sku")
            }
          }), !de && (0, ke.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: ye.sku
          })]
        }), Qe && (0, ke.jsx)(ne.f, {
          label: He("creatorMonetise:codeLabel"),
          children: (0, ke.jsx)(Be, {
            kind: Pe,
            sku: ye.sku
          })
        })]
      })
    }

    function ie(ee) {
      let {
        kind: Pe,
        price: Ne,
        locked: Me,
        problem: ye,
        onChange: Ye,
        onBlur: te
      } = ee;
      const {
        t: le
      } = (0, qe.D)();
      return (0, ke.jsx)(ne.f, {
        label: le(`creatorMonetise:priceLabel_${Pe}`),
        caption: le(Me ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${Pe}`, Ae.f),
        problem: ye,
        children: (0, ke.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, ke.jsx)(fe.b, {
            kind: Pe
          }), Me && (0, ke.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Ne
          }), !Me && (0, ke.jsx)(Fe.b, {
            className: "CreatorProductEditorInput",
            defaultValue: Ne,
            inputMode: "numeric",
            maxLength: Le.s[Pe].max.toLocaleString("en").length + 1,
            ariaLabel: le(`creatorMonetise:priceLabel_${Pe}`),
            onValueChange: Ye,
            onBlur: te
          })]
        })
      })
    }
    var Oe = Ne(9956),
      ce = Ne(9679);

    function ae(ee) {
      let {
        kind: Pe,
        game: Ne,
        product: ye,
        assets: Ye,
        onSaved: te,
        close: le
      } = ee;
      const {
        t: se
      } = (0, qe.D)(), {
        userContext: Qe
      } = (0, ue.d)(), xe = null === ye, [Re, Le] = (0, Me.useState)((() => null === ye ? (0, Ae.t)(Pe) : (0, Ae.c)(ye))), [me, He] = (0, Me.useState)(new Set), [Xe, de] = (0, Me.useState)(!1), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(!1), [je, Ke] = (0, Me.useState)(!1), [ze, We] = (0, Me.useState)(null), De = (0, Ae.h)(Pe, Re, xe ? Ne.products : null), Je = Object.keys(De).length > 0, ve = (0, Ae.r)(ye, Re), ne = ee => {
        We(null), Le((Pe => ({
          ...Pe,
          ...ee
        })))
      }, Ue = ee => {
        te(ee), le()
      }, we = ee => {
        Ke(!0), We(null), ee.then((ee => {
          let {
            product: Pe,
            problemKey: Ne
          } = ee;
          null !== Ne || null === Pe ? (null !== Pe && te(Pe), Ze(!1), We({
            field: null,
            key: null !== Ne && void 0 !== Ne ? Ne : "creatorMonetise:saveFailed"
          }), Ke(!1)) : Ue(Pe)
        }))
      }, Ee = null !== ze && null === ze.field && (0, ke.jsx)("div", {
        className: "CreatorProductEditorAnswer",
        children: se(ze.key, Ae.f)
      }), Te = (0, ke.jsxs)(ke.Fragment, {
        children: [Ee, null !== ye && !Ve && (0, ke.jsx)(Oe.c, {
          product: ye,
          disabled: je,
          asDeveloper: !1,
          askStop: () => {
            We(null), Ze(!0)
          },
          act: we
        })]
      }), oe = `creatorMonetise:${xe?"add":"edit"}Title_${Pe}`;
      return Se && null !== ye ? (0, ke.jsx)(Oe.d, {
        product: ye,
        saving: je,
        answer: Ee,
        act: we,
        onKeep: () => {
          Ze(!1)
        }
      }) : (0, ke.jsxs)(he.j, {
        close: le,
        className: "CreatorProductEditor",
        title: Ve ? "creatorMonetise:iconTitle" : oe,
        padStartsOn: "content",
        confirm: Ve ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: ve || je,
          loading: je,
          onClick: () => {
            Je ? He(new Set(Object.keys(De))) : (Ke(!0), We(null), (0, ce.m)(Qe, {
              schematicId: Ne.schematicId,
              sku: Re.sku,
              kind: Pe,
              listing: (0, Ae.i)(Re),
              ...null === ye ? {} : {
                expectedVersion: ye.version
              }
            }).then((ee => {
              if ("saved" !== ee.outcome) {
                if ("conflict" === ee.outcome && null !== ee.product) {
                  if (ee.product.kind === Pe && (0, Ae.r)(ee.product, Re)) return void Ue(ee.product);
                  te(ee.product)
                }
                We((0, Ae.p)(ee, xe)), Ke(!1)
              } else Ue(ee.product)
            })).catch((ee => {
              console.error("Failed to save a creator product", ee), We({
                field: null,
                key: "creatorMonetise:saveFailed"
              }), Ke(!1)
            })))
          }
        },
        cancel: Ve ? {
          text: "general:back",
          onClick: () => {
            Fe(!1)
          }
        } : {
          text: "general:cancel",
          onClick: le
        },
        footer: Te,
        children: [Ve && (0, ke.jsx)(pe, {
          picked: Re.icon,
          assets: Ye,
          onPick: ee => {
            ne({
              icon: ee
            }), Fe(!1)
          }
        }), !Ve && (0, ke.jsx)(Ie, {
          kind: Pe,
          product: ye,
          form: Re,
          assets: Ye,
          skuFollowsName: xe && !Xe,
          showCode: void 0 === De.sku,
          problemOf: ee => {
            if ((null === ze || void 0 === ze ? void 0 : ze.field) === ee) return se(ze.key, Ae.f);
            const Pe = me.has(ee) ? De[ee] : void 0;
            return void 0 === Pe ? null : se(Pe, Ae.f)
          },
          update: ne,
          showProblem: ee => {
            He((Pe => new Set([...Pe, ee])))
          },
          onSkuTyped: () => {
            de(!0)
          },
          onPickIcon: () => {
            Fe(!0)
          }
        })]
      })
    }
    var be = Ne(9988),
      eP = Ne(9953);
    const PP = ["emptyStepAdd", "emptyStepReview", "emptyStepSell"];

    function NP(ee) {
      let {
        kind: Pe,
        canEdit: Ne,
        dW: Me
      } = ee;
      const {
        t: ye
      } = (0, qe.D)();
      return Ne ? (0, ke.jsxs)(me.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, ke.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: PP.map(((ee, Ne) => (0, ke.jsxs)("li", {
            children: [(0, ke.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: Ne + 1
            }), ye(`creatorMonetise:${ee}_${Pe}`)]
          }, ee)))
        }), (0, ke.jsxs)(se.m, {
          className: "CreatorProductEmptyAdd",
          onClick: Me,
          children: [(0, ke.jsx)(Ye.b, {
            name: "plus"
          }), ye(`creatorMonetise:addFirst_${Pe}`)]
        })]
      }) : (0, ke.jsx)("div", {
        className: "StudioMonetiseSectionNone",
        children: ye(`creatorMonetise:none_${Pe}`)
      })
    }

    function MP(ee) {
      var Pe;
      let {
        kind: Ne,
        game: ye,
        assets: te,
        canEdit: le,
        isDeveloper: Qe,
        onProduct: xe
      } = ee;
      const {
        t: Re
      } = (0, qe.D)(), [he, ue] = (0, Me.useState)(void 0), He = (0, Me.useMemo)((() => (0, be.h)(ye.products.filter((ee => ee.kind === Ne)))), [ye.products, Ne]), Xe = He.filter((ee => "approved" === ee.status || "pendingReview" === ee.status)).length >= Le.i[Ne], de = (0, Me.useCallback)((ee => {
        ue(ee)
      }), []), Ve = (0, Me.useCallback)((() => {
        ue(null)
      }), []), Fe = (0, Me.useCallback)((() => {
        ue(void 0)
      }), []), Se = void 0 === he || null === he ? null : null !== (Pe = He.find((ee => ee.sku === he))) && void 0 !== Pe ? Pe : null;
      return (0, ke.jsxs)(me.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection",
        children: [(0, ke.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, ke.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, ke.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, ke.jsx)(fe.b, {
                kind: Ne
              }), Re(`creatorMonetise:${Ne}sTitle`)]
            }), 0 === He.length && (0, ke.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Re(`creatorMonetise:${Ne}sBody`)
            })]
          }), le && He.length > 0 && (0, ke.jsxs)(se.e, {
            className: "CreatorProductListAdd",
            disabled: Xe,
            onClick: Ve,
            children: [(0, ke.jsx)(Ye.b, {
              name: "plus"
            }), Re(`creatorMonetise:add_${Ne}`)]
          })]
        }), le && Xe && (0, ke.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Re(`creatorMonetise:full_${Ne}`, {
            count: Le.i[Ne]
          })
        }), 0 === He.length && (0, ke.jsx)(NP, {
          kind: Ne,
          canEdit: le,
          dW: Ve
        }), He.length > 0 && (0, ke.jsx)("ul", {
          className: "CreatorProductRows",
          children: He.map((ee => (0, ke.jsx)(eP.e, {
            product: ee,
            assets: te,
            isDeveloper: Qe,
            onEdit: le ? de : void 0,
            onProduct: xe
          }, ee.sku)))
        }), void 0 !== he && (null === he || null !== Se) && (0, ke.jsx)(ae, {
          kind: Ne,
          game: ye,
          product: Se,
          assets: te,
          onSaved: xe,
          close: Fe
        })]
      })
    }
    var qP = Ne(4217),
      yP = Ne(9524);
    const YP = [{
      id: "gemsAvailable",
      icon: (0, ke.jsx)(qP.h, {}),
      lead: !0
    }, {
      id: "members",
      icon: (0, ke.jsx)(Ye.b, {
        name: "user-group"
      })
    }, {
      id: "coresDelegated",
      icon: (0, ke.jsx)(qP.c, {})
    }];

    function tP(ee) {
      let {
        schematicId: Pe,
        hasApproved: Ne
      } = ee;
      const {
        t: Me
      } = (0, qe.D)(), {
        userContext: ye,
        isUserContextUpdating: te
      } = (0, ue.d)(), le = (0, yP.f)((async () => {
        const ee = await (0, ce.e)(ye, Pe);
        if ("ok" !== ee.outcome) throw new Error(`Creator sales summary answered ${ee.outcome}`);
        return ee.summary
      }), [ye, Pe], !te, "Failed to load creator sales"), se = "loaded" === le.status && Object.values(le.data).some((ee => ee > 0));
      return Ne || se || "error" === le.status ? (0, ke.jsxs)(me.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, ke.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ke.jsx)(Ye.b, {
            name: "coins"
          }), Me("creatorMonetise:salesTitle")]
        }), (0, ke.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: YP.map((ee => {
            let {
              id: Pe,
              icon: Ne,
              lead: qe
            } = ee;
            return (0, ke.jsxs)(me.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: Xe()("StudioMonetiseSalesStat", {
                StudioMonetiseSalesStatLead: qe
              }),
              children: [(0, ke.jsxs)("span", {
                className: "StudioMonetiseSalesStatLabel",
                children: [Ne, Me(`creatorMonetise:sales_${Pe}`)]
              }), (0, ke.jsx)("span", {
                className: "StudioMonetiseSalesStatValue",
                children: "loaded" === le.status ? le.data[Pe].toLocaleString() : "\u2026"
              }), qe && "loaded" === le.status && le.data.gemsPending > 0 && (0, ke.jsx)("span", {
                className: "StudioMonetiseSalesStatMore",
                children: Me("creatorMonetise:salesPending", {
                  amount: le.data.gemsPending.toLocaleString()
                })
              })]
            }, Pe)
          }))
        }), "error" === le.status && (0, ke.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Me("creatorMonetise:salesFailed")
        })]
      }) : null
    }
    const lP = [];

    function sP() {
      const {
        t: ee
      } = (0, qe.D)();
      return (0, ke.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, ke.jsx)("p", {
          children: ee("creatorMonetise:enableLine")
        }), (0, ke.jsxs)(se.m, {
          to: Qe.w.monetise,
          children: [(0, ke.jsx)(Ye.b, {
            name: "sparkle"
          }), ee("creatorMonetise:enableButton")]
        })]
      })
    }

    function QP(ee) {
      let {
        schematicId: Pe,
        gameName: Ne,
        published: le,
        isOwner: se,
        isDeveloper: Qe
      } = ee;
      const {
        t: xe
      } = (0, qe.D)(), {
        state: Re,
        onProduct: Le
      } = (0, ce.q)(Pe), me = (0, ye.d)(), he = "loaded" === Re.status ? Re.data.products : lP, ue = (0, Me.useMemo)((() => ({
        schematicId: Pe,
        name: Ne,
        published: le,
        products: he
      })), [Pe, Ne, le, he]);
      if ("loading" === Re.status) return (0, ke.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ke.jsx)(te.b, {})
      });
      if ("error" === Re.status) return (0, ke.jsx)("div", {
        className: "StudioPageMessage",
        children: xe("creatorMonetise:productsFailed")
      });
      const He = he.some((ee => "approved" === ee.status)),
        Xe = Qe && !se && he.some((ee => (0, be.e)(ee, !0)));
      return (0, ke.jsxs)(ke.Fragment, {
        children: [Xe && (0, ke.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: xe("creatorMonetise:devOnly")
        }), He && !le && (0, ke.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, ke.jsx)(Ye.b, {
            name: "lock"
          }), xe("creatorMonetise:gameUnpublished")]
        }), (0, ke.jsx)(tP, {
          schematicId: Pe,
          hasApproved: He
        }), (0, ke.jsx)(MP, {
          kind: "product",
          game: ue,
          assets: me,
          canEdit: se,
          isDeveloper: Qe,
          onProduct: Le
        }), (0, ke.jsx)(MP, {
          kind: "membership",
          game: ue,
          assets: me,
          canEdit: se,
          isDeveloper: Qe,
          onProduct: Le
        }), Qe && !se && (0, ke.jsx)(xP, {
          ownerDbId: Re.data.ownerDbId
        })]
      })
    }

    function xP(ee) {
      let {
        ownerDbId: Pe
      } = ee;
      const {
        t: Ne
      } = (0, qe.D)();
      return (0, ke.jsxs)(le.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, ge.c)(Pe),
        children: [Ne("creatorMonetise:creatorDashboard"), (0, ke.jsx)(Ye.b, {
          name: "arrow-right"
        })]
      })
    }

    function RP(ee) {
      let {
        isDeveloper: Pe,
        ...Ne
      } = ee;
      const {
        t: Me
      } = (0, qe.D)(), ye = (0, Re.p)();
      if ("loading" === ye.kind) return (0, ke.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, ke.jsx)(te.b, {})
      });
      if ("error" === ye.kind) return (0, ke.jsx)("div", {
        className: "StudioPageMessage",
        children: Me("creatorMonetise:failedToLoad")
      });
      const {
        tab: Ye
      } = ye.status;
      return (0, ke.jsxs)(ke.Fragment, {
        children: ["monetiseManage" === Ye && (0, ke.jsx)(QP, {
          ...Ne,
          isOwner: !0,
          isDeveloper: Pe
        }), "monetiseRevoked" === Ye && (0, ke.jsx)(xe.d, {
          status: ye.status
        }), "monetiseOnboarding" === Ye && (0, ke.jsx)(sP, {}), null === Ye && (0, ke.jsx)("div", {
          className: "StudioPageMessage",
          children: Me("creatorMonetise:notOpenYet")
        })]
      })
    }

    function LP(ee) {
      let {
        isOwner: Pe,
        isDeveloper: Ne,
        ...Me
      } = ee;
      return (0, ke.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [Pe && (0, ke.jsx)(RP, {
          ...Me,
          isDeveloper: Ne
        }), !Pe && (0, ke.jsx)(QP, {
          ...Me,
          isOwner: !1,
          isDeveloper: Ne
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);