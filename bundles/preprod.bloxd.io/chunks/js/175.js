export const id = 175;
export const ids = [175];
export const modules = {
  44549: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => ce
    });
    Ck(8701), Ck(10460), Ck(10464);
    var Xk = Ck(62),
      Sk = Ck(1510),
      Tk = Ck(8626),
      wk = Ck(1917),
      ik = Ck(2019),
      Gk = Ck(2079),
      Vk = Ck(2007),
      Yk = Ck(2102),
      dk = Ck(10500),
      uk = Ck(10505),
      Kk = Ck(8040),
      Qk = Ck(10532),
      Jk = Ck(1579),
      Pk = Ck(1876),
      xk = Ck(1414),
      ck = Ck(931),
      Ak = Ck(1363),
      yk = Ck.n(Ak),
      Uk = Ck(10545),
      Rk = Ck(5670),
      lk = Ck(2391),
      pk = Ck(7897),
      nk = Ck(10760),
      fk = Ck(10541),
      Zk = Ck(1402);
    const ak = 40,
      qk = (0, Xk.memo)((function(kk) {
        let {
          name: ek,
          assets: Ck,
          picked: Xk,
          onPick: Sk
        } = kk;
        const Tk = (0, Uk.l)(ek) ? (0, fk.e)(ek) : ek;
        return (0, Zk.jsx)("button", {
          type: "button",
          className: yk()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: Xk
          }),
          title: Tk,
          "aria-label": Tk,
          "aria-pressed": Xk,
          onClick: () => {
            Sk(ek)
          },
          children: (0, Zk.jsx)(nk.e, {
            name: ek,
            assets: Ck
          })
        })
      }));

    function bk(kk) {
      let {
        names: ek,
        assets: Ck,
        picked: Xk,
        onPick: Sk
      } = kk;
      const Tk = (0, pk.e)();
      return (0, Zk.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (Tk ? ek : ek.slice(0, ak)).map((kk => (0, Zk.jsx)(qk, {
          name: kk,
          assets: Ck,
          picked: kk === Xk,
          onPick: Sk
        }, kk)))
      })
    }

    function rk(kk) {
      let {
        picked: ek,
        assets: Ck,
        onPick: Tk
      } = kk;
      const {
        t: wk
      } = (0, Sk.D)(), [ik, Gk] = (0, Xk.useState)((() => (0, Uk.l)(ek) ? "symbols" : "items")), [Vk, Yk] = (0, Xk.useState)(""), dk = (0, fk.g)(Vk), uk = "" !== dk, {
        shown: Kk,
        total: Qk
      } = (0, Xk.useMemo)((() => (0, fk.b)(ik, dk)), [ik, dk]), Jk = (0, Xk.useMemo)((() => [{
        value: "items",
        label: wk("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: wk("creatorMonetise:iconKind_symbols")
      }]), [wk]);
      return (0, Zk.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, Zk.jsx)(lk.c, {
          className: "CreatorProductIconSearch",
          placeholderText: wk("creatorMonetise:iconSearch"),
          ariaLabel: wk("creatorMonetise:iconSearch"),
          onValueChange: Yk,
          enterKeyHint: "search",
          passEscape: !0
        }), !uk && (0, Zk.jsx)(Rk.e, {
          className: "CreatorProductIconKind",
          options: Jk,
          value: ik,
          onChange: Gk,
          ariaLabel: wk("creatorMonetise:iconKindLabel")
        }), 0 === Qk && (0, Zk.jsx)("div", {
          className: "CreatorProductIconNote",
          children: wk("creatorMonetise:iconNone")
        }), (0, Zk.jsx)(bk, {
          names: Kk,
          assets: Ck,
          picked: ek,
          onPick: Tk
        }, uk ? `search:${dk}` : ik), Kk.length < Qk && (0, Zk.jsx)("div", {
          className: "CreatorProductIconNote",
          children: wk(uk ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Kk.length,
            total: Qk.toLocaleString()
          })
        })]
      })
    }
    var Mk = Ck(10534),
      jk = Ck(8749),
      Lk = Ck(764),
      zk = Ck(4654),
      hk = Ck(6025),
      Dk = Ck(6077);

    function Ek(kk) {
      let {
        code: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), [Tk, ik] = (0, Dk.k)(), Gk = (0, Xk.useRef)(null), Vk = Ck(Tk ? "general:copied" : "general:copy");
      return (0, Zk.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, Zk.jsx)("pre", {
          ref: Gk,
          className: "CodeSnippetText",
          children: ek
        }), (0, Zk.jsx)("button", {
          type: "button",
          className: yk()("CodeSnippetCopy", {
            CodeSnippetCopied: Tk
          }),
          title: Vk,
          "aria-label": Vk,
          onClick: () => {
            (0, hk.k)(ek).then(ik, (kk => {
              console.error("Failed to copy a code snippet", kk), document.getSelection().selectAllChildren(Gk.current)
            }))
          },
          children: (0, Zk.jsx)(wk.c, {
            name: Tk ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var sk = Ck(10462);
    const Ik = {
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

    function tk(kk, ek, Ck) {
      const Xk = JSON.stringify(ek),
        {
          promptMethod: Sk,
          callback: Tk,
          idParam: wk
        } = Ik[kk];
      return [`// ${Ck.prompt}`, `// ${Sk}(playerId, ${Xk})`, "", Tk, `\tif (${wk} === ${Xk}) {`, `\t\t// ${Ck.grant}`, "\t}", "}"].join("\n")
    }

    function Wk(kk) {
      let {
        kind: ek,
        sku: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Sk.D)();
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(Ek, {
          code: tk(ek, Ck, {
            prompt: Xk(`creatorMonetise:codePrompt_${ek}`),
            grant: Xk(`creatorMonetise:codeGrant_${ek}`)
          })
        }), (0, Zk.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: sk.k,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: kk => {
            (0, zk.f)(kk, `${Lk.e}${sk.k}`)
          },
          children: [Xk("creatorMonetise:codeExample"), (0, Zk.jsx)(wk.c, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var Hk = Ck(10774),
      vk = Ck(10746);

    function mk(kk) {
      let {
        kind: ek,
        product: Ck,
        statusAction: Tk,
        form: ik,
        assets: Gk,
        skuFollowsName: Yk,
        iconFollowsName: dk,
        showCode: uk,
        problemOf: Kk,
        update: Jk,
        showProblem: Pk,
        onSkuTyped: xk,
        onPickIcon: ck
      } = kk;
      const {
        t: Ak
      } = (0, Sk.D)(), yk = (0, Xk.useRef)(null), Uk = null === Ck, Rk = "membership" === ek && null != (null === Ck || void 0 === Ck ? void 0 : Ck.live), pk = Kk("icon");
      return (0, Zk.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== Ck && (0, Zk.jsx)(Hk.h, {
          product: Ck,
          action: Tk
        }), (0, Zk.jsxs)("div", {
          className: "CreatorProductEditorTop",
          "data-pad-initial-area": !0,
          children: [(0, Zk.jsxs)(Vk._, {
            className: "CreatorProductEditorIcon",
            ariaLabel: Ak("creatorMonetise:iconChange"),
            onClick: ck,
            children: [(0, Zk.jsx)(nk.e, {
              name: ik.icon,
              assets: Gk
            }), (0, Zk.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, Zk.jsx)(wk.c, {
                name: "pen"
              })
            })]
          }), (0, Zk.jsx)(jk.f, {
            label: Ak("creatorMonetise:nameLabel"),
            problem: Kk("name"),
            children: (0, Zk.jsx)(lk.c, {
              className: "CreatorProductEditorInput",
              defaultValue: ik.name,
              maxLength: Qk.w,
              placeholderText: Ak(`creatorMonetise:namePlaceholder_${ek}`),
              onValueChange: kk => {
                const Ck = dk ? {
                  icon: (0, Mk.g)(ek, kk)
                } : {};
                if (!Yk) return void Jk({
                  name: kk,
                  ...Ck
                });
                const Xk = (0, Mk.h)(kk);
                yk.current && (yk.current.value = Xk), Jk({
                  name: kk,
                  ...Ck,
                  sku: Xk
                })
              },
              onBlur: () => {
                Pk("name")
              }
            })
          })]
        }), null !== pk && (0, Zk.jsx)(jk.f, {
          problem: pk
        }), (0, Zk.jsx)(jk.f, {
          label: Ak(`creatorMonetise:descriptionLabel_${ek}`),
          caption: ik.description.length >= .75 * Qk.m ? `${ik.description.length} / ${Qk.m}` : void 0,
          problem: Kk("description"),
          children: (0, Zk.jsx)(lk.c, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: ik.description,
            maxLength: Qk.m,
            placeholderText: Ak(`creatorMonetise:descriptionPlaceholder_${ek}`),
            onValueChange: kk => {
              Jk({
                description: kk
              })
            },
            onBlur: () => {
              Pk("description")
            }
          })
        }), (0, Zk.jsx)(Ok, {
          kind: ek,
          price: ik.price,
          locked: Rk,
          problem: Kk("price"),
          onChange: kk => {
            Jk({
              price: kk
            })
          },
          onBlur: () => {
            Pk("price")
          }
        }), (0, Zk.jsxs)(jk.f, {
          label: Ak("creatorMonetise:skuLabel"),
          caption: Uk ? Ak("creatorMonetise:skuHint") : void 0,
          problem: Kk("sku"),
          children: [Uk && (0, Zk.jsx)(lk.c, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: yk,
            defaultValue: ik.sku,
            maxLength: Qk.z,
            placeholderText: "membership" === ek ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: kk => {
              xk(), Jk({
                sku: kk
              })
            },
            onBlur: () => {
              Pk("sku")
            }
          }), !Uk && (0, Zk.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: ik.sku
          })]
        }), uk && (0, Zk.jsx)(jk.f, {
          label: Ak("creatorMonetise:codeLabel"),
          children: (0, Zk.jsx)(Wk, {
            kind: ek,
            sku: ik.sku
          })
        })]
      })
    }

    function Ok(kk) {
      let {
        kind: ek,
        price: Ck,
        locked: Xk,
        problem: Tk,
        onChange: wk,
        onBlur: ik
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)();
      return (0, Zk.jsx)(jk.f, {
        label: Gk(`creatorMonetise:priceLabel_${ek}`),
        caption: Gk(Xk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ek}`, Mk.d),
        problem: Tk,
        children: (0, Zk.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, Zk.jsx)(vk.d, {
            kind: ek
          }), Xk && (0, Zk.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: Ck
          }), !Xk && (0, Zk.jsx)(lk.c, {
            className: "CreatorProductEditorInput",
            defaultValue: Ck,
            inputMode: "numeric",
            maxLength: Qk.x[ek].max.toLocaleString("en").length + 1,
            ariaLabel: Gk(`creatorMonetise:priceLabel_${ek}`),
            onValueChange: wk,
            onBlur: ik
          })]
        })
      })
    }
    var gk = Ck(10751),
      Nk = Ck(10724),
      Bk = Ck(10522);

    function Fk(kk) {
      let {
        kind: ek,
        game: Ck,
        product: Tk,
        assets: wk,
        onSaved: ik,
        close: Gk
      } = kk;
      const {
        t: Yk
      } = (0, Sk.D)(), {
        userContext: dk
      } = (0, xk.b)(), uk = null === Tk, [Kk, Qk] = (0, Xk.useState)((() => null === Tk ? (0, Mk.q)(ek) : (0, Mk.c)(Tk))), [Jk, Ak] = (0, Xk.useState)(new Set), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(!1), [pk, nk] = (0, Xk.useState)(!1), [ak, qk] = (0, Xk.useState)(!1), [bk, jk] = (0, Xk.useState)(!1), [Lk, zk] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        if (uk) return (0, ck.h)((() => {
          (0, fk.c)()
        }))
      }), [uk]);
      const hk = (0, Mk.e)(ek, Kk, uk ? Ck.products : null),
        Dk = Object.keys(hk).length > 0,
        Ek = (0, Mk.n)(Tk, Kk),
        sk = kk => {
          zk(null), Qk((ek => ({
            ...ek,
            ...kk
          })))
        },
        Ik = kk => {
          ik(kk), Gk()
        },
        tk = kk => {
          jk(!0), zk(null), (0, Bk.K)(dk, {
            schematicId: Ck.schematicId,
            sku: Kk.sku,
            kind: ek,
            listing: kk,
            ...null === Tk ? {} : {
              expectedVersion: Tk.version
            }
          }).then((Ck => {
            if ("saved" !== Ck.outcome) {
              if ("conflict" === Ck.outcome && null !== Ck.product) {
                if (Ck.product.kind === ek && (0, Mk.o)(Ck.product, kk) && null === Ck.product.rejectionReason) return void Ik(Ck.product);
                ik(Ck.product)
              }
              zk((0, Mk.j)(Ck, uk)), jk(!1)
            } else Ik(Ck.product)
          })).catch((kk => {
            console.error("Failed to save a creator product", kk), zk({
              field: null,
              key: "creatorMonetise:saveFailed"
            }), jk(!1)
          }))
        },
        Wk = null === Tk ? null : Tk.live,
        Hk = null !== Tk && null !== Wk && (null !== Tk.draft || (0, Nk.p)(Tk)) && (0, Zk.jsx)(Vk._, {
          className: "CreatorProductEditorBackToLive",
          disabled: bk,
          onClick: () => {
            tk(Wk)
          },
          children: Yk(null === Tk.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
        }),
        vk = kk => {
          jk(!0), zk(null), kk.then((kk => {
            const {
              product: ek,
              problemKey: Ck
            } = "deleted" in kk ? {
              product: null,
              problemKey: "creatorMonetise:saveConflict"
            } : kk;
            null !== Ck || null === ek ? (null !== ek && ik(ek), qk(!1), zk({
              field: null,
              key: null !== Ck && void 0 !== Ck ? Ck : "creatorMonetise:saveFailed"
            }), jk(!1)) : Ik(ek)
          }))
        },
        Ok = null !== Lk && null === Lk.field && (0, Zk.jsx)("div", {
          className: "CreatorProductEditorAnswer",
          children: Yk(Lk.key, Mk.d)
        }),
        Fk = null !== Tk && (0, Zk.jsxs)(Zk.Fragment, {
          children: [Hk, (0, Zk.jsx)(gk.d, {
            product: Tk,
            disabled: bk,
            asDeveloper: !1,
            askStop: () => {
              zk(null), qk(!0)
            },
            act: vk
          })]
        }),
        ke = `creatorMonetise:${uk?"add":"edit"}Title_${ek}`;
      return ak && null !== Tk ? (0, Zk.jsx)(gk.g, {
        product: Tk,
        saving: bk,
        answer: Ok,
        act: vk,
        onKeep: () => {
          qk(!1)
        }
      }) : (0, Zk.jsxs)(Pk.j, {
        close: Gk,
        className: "CreatorProductEditor",
        title: Rk ? "creatorMonetise:iconTitle" : ke,
        padStartsOn: "content",
        confirm: Rk ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: Ek || bk,
          loading: bk,
          onClick: () => {
            Dk ? Ak(new Set(Object.keys(hk))) : tk((0, Mk.f)(Kk))
          }
        },
        cancel: Rk ? {
          text: "general:back",
          onClick: () => {
            lk(!1)
          }
        } : {
          text: "general:cancel",
          onClick: Gk
        },
        footer: Ok,
        children: [Rk && (0, Zk.jsx)(rk, {
          picked: Kk.icon,
          assets: wk,
          onPick: kk => {
            sk({
              icon: kk
            }), nk(!0), lk(!1)
          }
        }), !Rk && (0, Zk.jsx)(mk, {
          kind: ek,
          product: Tk,
          statusAction: Fk,
          form: Kk,
          assets: wk,
          skuFollowsName: uk && !yk,
          iconFollowsName: uk && !pk,
          showCode: void 0 === hk.sku,
          problemOf: kk => {
            if ((null === Lk || void 0 === Lk ? void 0 : Lk.field) === kk) return Yk(Lk.key, Mk.d);
            const ek = Jk.has(kk) ? hk[kk] : void 0;
            return void 0 === ek ? null : Yk(ek, Mk.d)
          },
          update: sk,
          showProblem: kk => {
            Ak((ek => new Set([...ek, kk])))
          },
          onSkuTyped: () => {
            Uk(!0)
          },
          onPickIcon: () => {
            lk(!0)
          }
        })]
      })
    }
    var ke = Ck(10454),
      ee = Ck(10737);
    const Ce = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];

    function Xe(kk) {
      let {
        YL: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), Xk = (0, ke.l)();
      return (0, Zk.jsxs)(Jk.e, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, Zk.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: Ce.map(((kk, ek) => (0, Zk.jsxs)("li", {
            children: [(0, Zk.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: ek + 1
            }), Ck(`creatorMonetise:${kk}`)]
          }, kk)))
        }), (0, Zk.jsxs)(Vk.i, {
          className: "CreatorProductEmptyAdd",
          disabled: Xk,
          onClick: Xk ? void 0 : ek,
          children: [(0, Zk.jsx)(wk.c, {
            name: "plus"
          }), Ck("creatorMonetise:add_product")]
        })]
      })
    }

    function Se(kk) {
      var ek;
      let {
        kind: Ck,
        game: Tk,
        countBySku: ik,
        assets: Gk,
        canEdit: Yk,
        isDeveloper: dk,
        onProduct: uk,
        onDeleted: Kk
      } = kk;
      const {
        t: Jk
      } = (0, Sk.D)(), Pk = (0, ke.l)(), [xk, ck] = (0, Xk.useState)(void 0), Ak = (0, Xk.useMemo)((() => (0, Nk.C)(Tk.products.filter((kk => kk.kind === Ck)))), [Tk.products, Ck]), yk = Ak.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Qk.r[Ck], Uk = Yk && "product" === Ck && 0 === Ak.length, Rk = (0, Xk.useCallback)((kk => {
        ck(kk)
      }), []), lk = (0, Xk.useCallback)((() => {
        ck(null)
      }), []), pk = (0, Xk.useCallback)((() => {
        ck(void 0)
      }), []), nk = void 0 === xk || null === xk ? null : null !== (ek = Ak.find((kk => kk.sku === xk))) && void 0 !== ek ? ek : null;
      return (0, Zk.jsxs)("section", {
        className: "StudioMonetiseSection",
        children: [(0, Zk.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, Zk.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, Zk.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, Zk.jsx)(vk.d, {
                kind: Ck
              }), Jk(`creatorMonetise:${Ck}sTitle`)]
            }), 0 === Ak.length && (0, Zk.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Jk(`creatorMonetise:${Ck}sBody`)
            })]
          }), Yk && !Uk && (0, Zk.jsxs)(Vk.d, {
            className: "CreatorProductListAdd",
            disabled: yk || Pk,
            onClick: Pk ? void 0 : lk,
            children: [(0, Zk.jsx)(wk.c, {
              name: "plus"
            }), Jk(`creatorMonetise:add_${Ck}`)]
          })]
        }), Yk && yk && (0, Zk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Jk(`creatorMonetise:full_${Ck}`, {
            count: Qk.r[Ck]
          })
        }), 0 === Ak.length && !Yk && (0, Zk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Jk(`creatorMonetise:none_${Ck}`)
        }), Uk && (0, Zk.jsx)(Xe, {
          YL: lk
        }), Ak.length > 0 && (0, Zk.jsx)("ul", {
          className: "CreatorProductRows",
          children: Ak.map((kk => {
            var ek;
            return (0, Zk.jsx)(ee.b, {
              product: kk,
              count: null === ik ? null : null !== (ek = ik.get(kk.sku)) && void 0 !== ek ? ek : 0,
              assets: Gk,
              isDeveloper: dk,
              onEdit: Yk ? Rk : void 0,
              onProduct: uk,
              onDeleted: Kk
            }, kk.sku)
          }))
        }), void 0 !== xk && (null === xk || null !== nk) && (0, Zk.jsx)(Fk, {
          kind: Ck,
          game: Tk,
          product: nk,
          assets: Gk,
          onSaved: uk,
          close: pk
        })]
      })
    }
    var oe = Ck(447),
      Te = Ck(4702),
      we = Ck(10487);
    const ie = [{
        id: "superGems",
        icon: (0, Zk.jsx)(Te.f, {}),
        lead: !0
      }, {
        id: "members",
        icon: (0, Zk.jsx)(wk.c, {
          name: "user-group"
        })
      }, {
        id: "coresDelegated",
        icon: (0, Zk.jsx)(Te.d, {})
      }],
      Ge = [{
        id: "total",
        icon: (0, Zk.jsx)(wk.c, {
          name: "coins"
        }),
        lead: !0
      }, ...we.g];

    function Ve(kk) {
      let {
        label: ek,
        icon: Ck,
        value: Xk,
        lead: Sk
      } = kk;
      return (0, Zk.jsxs)(Jk.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: yk()("StudioMonetiseSalesStat", {
          StudioMonetiseSalesStatLead: Sk
        }),
        children: [(0, Zk.jsxs)("span", {
          className: "StudioMonetiseSalesStatLabel",
          children: [Ck, ek]
        }), (0, Zk.jsx)("span", {
          className: "StudioMonetiseSalesStatValue",
          children: Xk
        })]
      })
    }

    function Ye(kk) {
      let {
        state: ek,
        hasApproved: Ck,
        earnings: Xk
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)(), ik = "loaded" === ek.status && (ek.data.superGems > 0 || ek.data.bySku.length > 0);
      return Ck || ik || "error" === ek.status ? (0, Zk.jsxs)("section", {
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, Zk.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Zk.jsx)(wk.c, {
            name: "coins"
          }), Tk("creatorMonetise:salesTitle")]
        }), (0, Zk.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: ie.map((kk => {
            let {
              id: Ck,
              icon: Xk,
              lead: Sk
            } = kk;
            return (0, Zk.jsx)(Ve, {
              label: Tk(`creatorMonetise:sales_${Ck}`),
              icon: Xk,
              value: "loaded" === ek.status ? ek.data[Ck].toLocaleString() : "\u2026",
              lead: Sk
            }, Ck)
          }))
        }), "error" === ek.status && (0, Zk.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Tk("creatorMonetise:salesFailed")
        }), null !== Xk && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("ul", {
            className: "StudioMonetiseSalesStats",
            children: Ge.map((kk => {
              let {
                id: ek,
                icon: Ck,
                lead: Sk
              } = kk;
              return (0, Zk.jsx)(Ve, {
                label: Tk(`creatorMonetise:earningsPerPlayer_${ek}`),
                icon: Ck,
                value: (0, we.j)(Xk[ek]),
                lead: Sk
              }, ek)
            }))
          }), (0, Zk.jsx)("p", {
            className: "StudioMonetiseSalesNote",
            children: Tk("creatorMonetise:earningsPerPlayerNote", {
              days: oe.ob
            })
          })]
        }), null === Xk && (0, Zk.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: Tk("creatorMonetise:earningsPerPlayerNone", {
            days: oe.ob
          })
        })]
      }) : null
    }
    const de = [];

    function ue(kk) {
      let {
        status: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), [Tk, ik] = (0, Xk.useState)(!1), Gk = (0, ke.l)(), uk = (0, Kk.u)(ek, !Gk).canAccept, Qk = (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(wk.c, {
          name: Kk.r.icon
        }), Ck(Kk.r.labelKey)]
      });
      return (0, Zk.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, Zk.jsx)("p", {
          children: Ck(null !== ek.agreement ? "creatorMonetise:reacceptLine" : Kk.r.lineKey)
        }), uk && (0, Zk.jsx)(Vk.i, {
          onClick: () => {
            ik(!0)
          },
          children: Qk
        }), !uk && !Gk && (0, Zk.jsx)(Vk.i, {
          to: Yk.x.monetise,
          children: Qk
        }), Gk && (0, Zk.jsx)(Vk.i, {
          disabled: !0,
          children: Qk
        }), Tk && (0, Zk.jsx)(dk.c, {
          close: () => {
            ik(!1)
          },
          mode: {
            kind: "accept"
          }
        })]
      })
    }

    function Ke(kk) {
      let {
        schematicId: ek,
        gameName: Ck,
        published: Gk,
        earnings: Vk,
        isOwner: Yk,
        isDeveloper: dk,
        load: uk
      } = kk;
      const {
        t: Kk
      } = (0, Sk.D)(), {
        state: Qk,
        onProduct: Jk,
        onDeleted: Pk
      } = uk, xk = (0, Bk.S)(ek), ck = (0, Xk.useMemo)((() => "loaded" === xk.status ? new Map(xk.data.bySku.map((kk => {
        let {
          sku: ek,
          count: Ck
        } = kk;
        return [ek, Ck]
      }))) : null), [xk]), Ak = (0, Tk.e)(), yk = "loaded" === Qk.status ? Qk.data.products : de, Uk = (0, Xk.useMemo)((() => ({
        schematicId: ek,
        name: Ck,
        published: Gk,
        products: yk
      })), [ek, Ck, Gk, yk]);
      if ("loading" === Qk.status) return (0, Zk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, Zk.jsx)(ik.b, {})
      });
      if ("error" === Qk.status) return (0, Zk.jsx)("div", {
        className: "StudioPageMessage",
        children: Kk("creatorMonetise:productsFailed")
      });
      const Rk = yk.some((kk => "approved" === kk.status)),
        lk = dk && !Yk && yk.some((kk => (0, Nk.n)(kk)));
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [lk && (0, Zk.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: Kk("creatorMonetise:devOnly")
        }), Rk && !Gk && (0, Zk.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, Zk.jsx)(wk.c, {
            name: "lock"
          }), Kk("creatorMonetise:gameUnpublished")]
        }), (0, Zk.jsx)(Ye, {
          state: xk,
          hasApproved: Rk,
          earnings: Vk
        }), (0, Zk.jsx)(Se, {
          kind: "product",
          game: Uk,
          countBySku: ck,
          assets: Ak,
          canEdit: Yk,
          isDeveloper: dk,
          onProduct: Jk,
          onDeleted: Pk
        }), (0, Zk.jsx)(Se, {
          kind: "membership",
          game: Uk,
          countBySku: ck,
          assets: Ak,
          canEdit: Yk,
          isDeveloper: dk,
          onProduct: Jk,
          onDeleted: Pk
        }), dk && !Yk && (0, Zk.jsxs)("div", {
          className: "StudioGameMonetiseCreatorLinks",
          children: [(0, Zk.jsx)(Qe, {
            ownerDbId: Qk.data.ownerDbId
          }), (0, Zk.jsx)(ke.h, {
            to: (0, sk.i)(ek, !0)
          })]
        })]
      })
    }

    function Qe(kk) {
      let {
        ownerDbId: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)();
      return (0, Zk.jsxs)(Gk.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, sk.e)(ek),
        children: [Ck("creatorMonetise:creatorDashboard"), (0, Zk.jsx)(wk.c, {
          name: "arrow-right"
        })]
      })
    }

    function Je(kk) {
      return (0, Zk.jsx)(Ke, {
        ...kk,
        load: (0, Bk.M)(kk.schematicId)
      })
    }

    function Pe(kk) {
      let {
        isDeveloper: ek,
        viewed: Ck,
        ...Xk
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)(), wk = (0, Kk.v)(null === Ck || void 0 === Ck ? void 0 : Ck.owner, {
        refresh: !0
      });
      if ("loading" === wk.kind) return (0, Zk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, Zk.jsx)(ik.b, {})
      });
      if ("error" === wk.kind) return (0, Zk.jsx)("div", {
        className: "StudioPageMessage",
        children: Tk("creatorMonetise:failedToLoad")
      });
      const {
        tab: Gk
      } = wk.status;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: ["monetiseManage" === Gk && void 0 === Ck && (0, Zk.jsx)(Je, {
          ...Xk,
          isOwner: !0,
          isDeveloper: ek
        }), "monetiseManage" === Gk && void 0 !== Ck && (0, Zk.jsx)(Ke, {
          ...Xk,
          isOwner: !0,
          isDeveloper: ek,
          load: Ck.load
        }), "monetiseRevoked" === Gk && (0, Zk.jsx)(uk.b, {
          status: wk.status
        }), "monetiseOnboarding" === Gk && (0, Zk.jsx)(ue, {
          status: wk.status
        })]
      })
    }

    function xe(kk) {
      let {
        onOwnerKnown: ek,
        ...Ck
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)(), wk = (0, Bk.M)(Ck.schematicId), Gk = "loaded" === wk.state.status ? wk.state.data.ownerDbId : null;
      return (0, Xk.useEffect)((() => {
        null !== Gk && (null === ek || void 0 === ek || ek(Gk))
      }), [Gk, ek]), "loading" === wk.state.status ? (0, Zk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, Zk.jsx)(ik.b, {})
      }) : "error" === wk.state.status ? (0, Zk.jsx)("div", {
        className: "StudioPageMessage",
        children: Tk("creatorMonetise:productsFailed")
      }) : (0, Zk.jsx)(Pe, {
        ...Ck,
        isDeveloper: !1,
        viewed: {
          owner: wk.state.data.ownerDbId,
          load: wk
        }
      })
    }

    function ce(kk) {
      let {
        isOwner: ek,
        isDeveloper: Ck,
        onOwnerKnown: Xk,
        ...Sk
      } = kk;
      const Tk = (0, ke.l)();
      return (0, Zk.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [Tk && (0, Zk.jsx)(xe, {
          ...Sk,
          onOwnerKnown: Xk
        }), !Tk && ek && (0, Zk.jsx)(Pe, {
          ...Sk,
          isDeveloper: Ck
        }), !Tk && !ek && (0, Zk.jsx)(Je, {
          ...Sk,
          isOwner: !1,
          isDeveloper: Ck
        })]
      })
    }
  },
  10487: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      g: () => Yk,
      j: () => Vk
    });
    var Xk = Ck(10471),
      Sk = Ck(745),
      Tk = Ck(1510),
      wk = Ck(4702),
      ik = Ck(1884),
      Gk = Ck(1402);

    function Vk(kk) {
      const ek = (0, Xk.d)(kk);
      return 0 === ek ? (0, Sk.K)(Math.round(kk)) : kk.toLocaleString(void 0, {
        minimumFractionDigits: ek,
        maximumFractionDigits: ek
      })
    }
    const Yk = [{
      id: "superGems",
      icon: (0, Gk.jsx)(wk.f, {})
    }, {
      id: "memberCores",
      icon: (0, Gk.jsx)(wk.d, {})
    }];

    function dk(kk) {
      let {
        earnings: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return null === ek ? (0, Gk.jsx)("td", {
        children: "-"
      }) : (0, Gk.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Gk.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Vk(ek.total)
        }), (0, Gk.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Yk.map((kk => {
            let {
              id: Xk,
              icon: Sk
            } = kk;
            const Tk = Ck(`creatorMonetise:earningsPerPlayer_${Xk}`),
              wk = Vk(ek[Xk]);
            return (0, Gk.jsx)(ik.g, {
              tooltipInner: Tk,
              hoverOnly: !0,
              children: (0, Gk.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Tk}: ${wk}`,
                children: [Sk, wk]
              })
            }, Xk)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);