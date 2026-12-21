export const id = 345;
export const ids = [345];
export const modules = {
  43794: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => GR
    });
    jk(7911), jk(9633), jk(9610);
    var rk = jk(76),
      Yk = jk(1528),
      Qk = jk(7819),
      wk = jk(1867),
      Tk = jk(1982),
      ck = jk(2034),
      yk = jk(1970),
      Uk = jk(2061),
      Ak = jk(9630),
      Ck = jk(7901),
      Ek = jk(9643),
      Gk = jk(1606),
      Lk = jk(1833),
      Dk = jk(1454),
      bk = jk(1383),
      Bk = jk.n(bk),
      Ik = jk(9657),
      dk = jk(5055),
      lk = jk(2307),
      Sk = jk(7237),
      qk = jk(9873),
      nk = jk(9663);
    const Kk = 120;

    function ak(kk) {
      return kk.replace(/-/g, " ")
    }

    function pk(kk, Rk) {
      const jk = [
        [],
        [],
        []
      ];
      for (const rk of kk) {
        const kk = ak(rk.toLowerCase()),
          Yk = kk.indexOf(Rk); - 1 !== Yk && jk[kk === Rk ? 0 : 0 === Yk || " " === kk[Yk - 1] ? 1 : 2].push(rk)
      }
      return jk
    }
    var zk = jk(1413);
    const Fk = 40,
      Hk = (0, rk.memo)((function(kk) {
        let {
          name: Rk,
          assets: jk,
          picked: rk,
          onPick: Yk
        } = kk;
        const Qk = (0, Ik.h)(Rk) ? ak(Rk) : Rk;
        return (0, zk.jsx)("button", {
          type: "button",
          className: Bk()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: rk
          }),
          title: Qk,
          "aria-label": Qk,
          "aria-pressed": rk,
          onClick: () => {
            Yk(Rk)
          },
          children: (0, zk.jsx)(qk.c, {
            name: Rk,
            assets: jk
          })
        })
      }));

    function Zk(kk) {
      let {
        names: Rk,
        assets: jk,
        picked: rk,
        onPick: Yk
      } = kk;
      const Qk = (0, Sk.b)();
      return (0, zk.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (Qk ? Rk : Rk.slice(0, Fk)).map((kk => (0, zk.jsx)(Hk, {
          name: kk,
          assets: jk,
          picked: kk === rk,
          onPick: Yk
        }, kk)))
      })
    }

    function tk(kk) {
      let {
        picked: Rk,
        assets: jk,
        onPick: Qk
      } = kk;
      const {
        t: wk
      } = (0, Yk.D)(), [Tk, ck] = (0, rk.useState)((() => (0, Ik.h)(Rk) ? "symbols" : "items")), [yk, Uk] = (0, rk.useState)(""), Ak = function(kk) {
        return ak(kk.toLowerCase()).replace(/\s+/g, " ").trim()
      }(yk), Ck = "" !== Ak, {
        shown: Ek,
        total: Gk
      } = (0, rk.useMemo)((() => function(kk, Rk) {
        if ("" === Rk) {
          const Rk = "items" === kk ? (0, Ik.c)() : nk.f;
          return {
            shown: "items" === kk ? Rk.slice(0, Kk) : Rk,
            total: Rk.length
          }
        }
        const jk = pk((0, Ik.c)(), Rk),
          rk = pk(nk.f, Rk),
          Yk = [];
        let Qk = Kk;
        for (let wk = 0; wk < jk.length; wk++) {
          const kk = jk[wk].slice(0, Qk);
          Qk -= kk.length, Yk.push(...rk[wk], ...kk)
        }
        return {
          shown: Yk,
          total: jk.flat().length + rk.flat().length
        }
      }(Tk, Ak)), [Tk, Ak]), Lk = (0, rk.useMemo)((() => [{
        value: "items",
        label: wk("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: wk("creatorMonetise:iconKind_symbols")
      }]), [wk]);
      return (0, zk.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, zk.jsx)(lk.d, {
          className: "CreatorProductIconSearch",
          placeholderText: wk("creatorMonetise:iconSearch"),
          ariaLabel: wk("creatorMonetise:iconSearch"),
          onValueChange: Uk,
          enterKeyHint: "search",
          passEscape: !0
        }), !Ck && (0, zk.jsx)(dk.c, {
          className: "CreatorProductIconKind",
          options: Lk,
          value: Tk,
          onChange: ck,
          ariaLabel: wk("creatorMonetise:iconKindLabel")
        }), 0 === Gk && (0, zk.jsx)("div", {
          className: "CreatorProductIconNote",
          children: wk("creatorMonetise:iconNone")
        }), (0, zk.jsx)(Zk, {
          names: Ek,
          assets: jk,
          picked: Rk,
          onPick: Qk
        }, Ck ? `search:${Ak}` : Tk), Ek.length < Gk && (0, zk.jsx)("div", {
          className: "CreatorProductIconNote",
          children: wk(Ck ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: Ek.length,
            total: Gk.toLocaleString()
          })
        })]
      })
    }
    var Xk = jk(9648),
      xk = jk(7949),
      Jk = jk(794),
      Nk = jk(4230),
      vk = jk(5378),
      fk = jk(5415);

    function ik(kk) {
      let {
        code: Rk
      } = kk;
      const {
        t: jk
      } = (0, Yk.D)(), [Qk, Tk] = (0, fk.j)(), ck = (0, rk.useRef)(null), yk = jk(Qk ? "general:copied" : "general:copy");
      return (0, zk.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, zk.jsx)("pre", {
          ref: ck,
          className: "CodeSnippetText",
          children: Rk
        }), (0, zk.jsx)("button", {
          type: "button",
          className: Bk()("CodeSnippetCopy", {
            CodeSnippetCopied: Qk
          }),
          title: yk,
          "aria-label": yk,
          onClick: () => {
            (0, vk.j)(Rk).then(Tk, (kk => {
              console.error("Failed to copy a code snippet", kk), document.getSelection().selectAllChildren(ck.current)
            }))
          },
          children: (0, zk.jsx)(wk.e, {
            name: Qk ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var Vk = jk(9847);
    const sk = {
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

    function uk(kk, Rk, jk) {
      const rk = JSON.stringify(Rk),
        {
          promptMethod: Yk,
          callback: Qk,
          idParam: wk
        } = sk[kk];
      return [`// ${jk.prompt}`, `// ${Yk}(playerId, ${rk})`, "", Qk, `\tif (${wk} === ${rk}) {`, `\t\t// ${jk.grant}`, "\t}", "}"].join("\n")
    }

    function Pk(kk) {
      let {
        kind: Rk,
        sku: jk
      } = kk;
      const {
        t: rk
      } = (0, Yk.D)();
      return (0, zk.jsxs)(zk.Fragment, {
        children: [(0, zk.jsx)(ik, {
          code: uk(Rk, jk, {
            prompt: rk(`creatorMonetise:codePrompt_${Rk}`),
            grant: rk(`creatorMonetise:codeGrant_${Rk}`)
          })
        }), (0, zk.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: Vk.h,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: kk => {
            (0, Nk.c)(kk, `${Jk.e}${Vk.h}`)
          },
          children: [rk("creatorMonetise:codeExample"), (0, zk.jsx)(wk.e, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var mk = jk(9879),
      hk = jk(9875);

    function gk(kk) {
      let {
        kind: Rk,
        product: jk,
        form: Qk,
        assets: Tk,
        skuFollowsName: ck,
        showCode: Uk,
        problemOf: Ak,
        update: Ck,
        showProblem: Gk,
        onSkuTyped: Lk,
        onPickIcon: Dk
      } = kk;
      const {
        t: bk
      } = (0, Yk.D)(), Bk = (0, rk.useRef)(null), Ik = null === jk, dk = "membership" === Rk && null != (null === jk || void 0 === jk ? void 0 : jk.live), Sk = Ak("icon");
      return (0, zk.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== jk && (0, zk.jsx)(mk.h, {
          product: jk
        }), (0, zk.jsxs)("div", {
          className: "CreatorProductEditorTop",
          children: [(0, zk.jsxs)(yk._, {
            className: "CreatorProductEditorIcon",
            ariaLabel: bk("creatorMonetise:iconChange"),
            onClick: Dk,
            children: [(0, zk.jsx)(qk.c, {
              name: Qk.icon,
              assets: Tk
            }), (0, zk.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, zk.jsx)(wk.e, {
                name: "pen"
              })
            })]
          }), (0, zk.jsx)(xk.e, {
            label: bk("creatorMonetise:nameLabel"),
            problem: Ak("name"),
            children: (0, zk.jsx)(lk.d, {
              className: "CreatorProductEditorInput",
              defaultValue: Qk.name,
              maxLength: Ek.n,
              placeholderText: bk(`creatorMonetise:namePlaceholder_${Rk}`),
              onValueChange: kk => {
                if (!ck) return void Ck({
                  name: kk
                });
                const Rk = (0, Xk.t)(kk);
                Bk.current && (Bk.current.value = Rk), Ck({
                  name: kk,
                  sku: Rk
                })
              },
              onBlur: () => {
                Gk("name")
              }
            })
          })]
        }), null !== Sk && (0, zk.jsx)(xk.e, {
          problem: Sk
        }), (0, zk.jsx)(xk.e, {
          label: bk(`creatorMonetise:descriptionLabel_${Rk}`),
          caption: Qk.description.length >= .75 * Ek.f ? `${Qk.description.length} / ${Ek.f}` : void 0,
          problem: Ak("description"),
          children: (0, zk.jsx)(lk.d, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: Qk.description,
            maxLength: Ek.f,
            placeholderText: bk(`creatorMonetise:descriptionPlaceholder_${Rk}`),
            onValueChange: kk => {
              Ck({
                description: kk
              })
            },
            onBlur: () => {
              Gk("description")
            }
          })
        }), (0, zk.jsx)(ek, {
          kind: Rk,
          price: Qk.price,
          locked: dk,
          problem: Ak("price"),
          onChange: kk => {
            Ck({
              price: kk
            })
          },
          onBlur: () => {
            Gk("price")
          }
        }), (0, zk.jsxs)(xk.e, {
          label: bk("creatorMonetise:skuLabel"),
          caption: Ik ? bk("creatorMonetise:skuHint") : void 0,
          problem: Ak("sku"),
          children: [Ik && (0, zk.jsx)(lk.d, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: Bk,
            defaultValue: Qk.sku,
            maxLength: Ek.s,
            placeholderText: "membership" === Rk ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: kk => {
              Lk(), Ck({
                sku: kk
              })
            },
            onBlur: () => {
              Gk("sku")
            }
          }), !Ik && (0, zk.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: Qk.sku
          })]
        }), Uk && (0, zk.jsx)(xk.e, {
          label: bk("creatorMonetise:codeLabel"),
          children: (0, zk.jsx)(Pk, {
            kind: Rk,
            sku: Qk.sku
          })
        })]
      })
    }

    function ek(kk) {
      let {
        kind: Rk,
        price: jk,
        locked: rk,
        problem: Qk,
        onChange: wk,
        onBlur: Tk
      } = kk;
      const {
        t: ck
      } = (0, Yk.D)();
      return (0, zk.jsx)(xk.e, {
        label: ck(`creatorMonetise:priceLabel_${Rk}`),
        caption: ck(rk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${Rk}`, Xk.h),
        problem: Qk,
        children: (0, zk.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, zk.jsx)(hk.c, {
            kind: Rk
          }), rk && (0, zk.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: jk
          }), !rk && (0, zk.jsx)(lk.d, {
            className: "CreatorProductEditorInput",
            defaultValue: jk,
            inputMode: "numeric",
            maxLength: Ek.r[Rk].max.toLocaleString("en").length + 1,
            ariaLabel: ck(`creatorMonetise:priceLabel_${Rk}`),
            onValueChange: wk,
            onBlur: Tk
          })]
        })
      })
    }
    var Wk = jk(9864),
      Ok = jk(9635);

    function Mk(kk) {
      let {
        kind: Rk,
        game: jk,
        product: Qk,
        assets: wk,
        onSaved: Tk,
        close: ck
      } = kk;
      const {
        t: yk
      } = (0, Yk.D)(), {
        userContext: Uk
      } = (0, Dk.d)(), Ak = null === Qk, [Ck, Ek] = (0, rk.useState)((() => null === Qk ? (0, Xk.A)(Rk) : (0, Xk.d)(Qk))), [Gk, bk] = (0, rk.useState)(new Set), [Bk, Ik] = (0, rk.useState)(!1), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(!1), [nk, Kk] = (0, rk.useState)(!1), [ak, pk] = (0, rk.useState)(null), Fk = (0, Xk.l)(Rk, Ck, Ak ? jk.products : null), Hk = Object.keys(Fk).length > 0, Zk = (0, Xk.z)(Qk, Ck), xk = kk => {
        pk(null), Ek((Rk => ({
          ...Rk,
          ...kk
        })))
      }, Jk = kk => {
        Tk(kk), ck()
      }, Nk = kk => {
        Kk(!0), pk(null), kk.then((kk => {
          let {
            product: Rk,
            problemKey: jk
          } = kk;
          null !== jk || null === Rk ? (null !== Rk && Tk(Rk), qk(!1), pk({
            field: null,
            key: null !== jk && void 0 !== jk ? jk : "creatorMonetise:saveFailed"
          }), Kk(!1)) : Jk(Rk)
        }))
      }, vk = null !== ak && null === ak.field && (0, zk.jsx)("div", {
        className: "CreatorProductEditorAnswer",
        children: yk(ak.key, Xk.h)
      }), fk = (0, zk.jsxs)(zk.Fragment, {
        children: [vk, null !== Qk && !dk && (0, zk.jsx)(Wk.c, {
          product: Qk,
          disabled: nk,
          asDeveloper: !1,
          askStop: () => {
            pk(null), qk(!0)
          },
          act: Nk
        })]
      }), ik = `creatorMonetise:${Ak?"add":"edit"}Title_${Rk}`;
      return Sk && null !== Qk ? (0, zk.jsx)(Wk.f, {
        product: Qk,
        saving: nk,
        answer: vk,
        act: Nk,
        onKeep: () => {
          qk(!1)
        }
      }) : (0, zk.jsxs)(Lk.h, {
        close: ck,
        className: "CreatorProductEditor",
        title: dk ? "creatorMonetise:iconTitle" : ik,
        padStartsOn: "content",
        confirm: dk ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: Zk || nk,
          loading: nk,
          onClick: () => {
            Hk ? bk(new Set(Object.keys(Fk))) : (Kk(!0), pk(null), (0, Ok.r)(Uk, {
              schematicId: jk.schematicId,
              sku: Ck.sku,
              kind: Rk,
              listing: (0, Xk.m)(Ck),
              ...null === Qk ? {} : {
                expectedVersion: Qk.version
              }
            }).then((kk => {
              if ("saved" !== kk.outcome) {
                if ("conflict" === kk.outcome && null !== kk.product) {
                  if (kk.product.kind === Rk && (0, Xk.z)(kk.product, Ck)) return void Jk(kk.product);
                  Tk(kk.product)
                }
                pk((0, Xk.w)(kk, Ak)), Kk(!1)
              } else Jk(kk.product)
            })).catch((kk => {
              console.error("Failed to save a creator product", kk), pk({
                field: null,
                key: "creatorMonetise:saveFailed"
              }), Kk(!1)
            })))
          }
        },
        cancel: dk ? {
          text: "general:back",
          onClick: () => {
            lk(!1)
          }
        } : {
          text: "general:cancel",
          onClick: ck
        },
        footer: fk,
        children: [dk && (0, zk.jsx)(tk, {
          picked: Ck.icon,
          assets: wk,
          onPick: kk => {
            xk({
              icon: kk
            }), lk(!1)
          }
        }), !dk && (0, zk.jsx)(gk, {
          kind: Rk,
          product: Qk,
          form: Ck,
          assets: wk,
          skuFollowsName: Ak && !Bk,
          showCode: void 0 === Fk.sku,
          problemOf: kk => {
            if ((null === ak || void 0 === ak ? void 0 : ak.field) === kk) return yk(ak.key, Xk.h);
            const Rk = Gk.has(kk) ? Fk[kk] : void 0;
            return void 0 === Rk ? null : yk(Rk, Xk.h)
          },
          update: xk,
          showProblem: kk => {
            bk((Rk => new Set([...Rk, kk])))
          },
          onSkuTyped: () => {
            Ik(!0)
          },
          onPickIcon: () => {
            lk(!0)
          }
        })]
      })
    }
    var kR = jk(9885),
      RR = jk(9855);
    const jR = ["emptyStepAdd", "emptyStepReview", "emptyStepSell"];

    function rR(kk) {
      let {
        kind: Rk,
        canEdit: jk,
        SF: rk
      } = kk;
      const {
        t: Qk
      } = (0, Yk.D)();
      return jk ? (0, zk.jsxs)(Gk.b, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, zk.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: jR.map(((kk, jk) => (0, zk.jsxs)("li", {
            children: [(0, zk.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: jk + 1
            }), Qk(`creatorMonetise:${kk}_${Rk}`)]
          }, kk)))
        }), (0, zk.jsxs)(yk.j, {
          className: "CreatorProductEmptyAdd",
          onClick: rk,
          children: [(0, zk.jsx)(wk.e, {
            name: "plus"
          }), Qk(`creatorMonetise:addFirst_${Rk}`)]
        })]
      }) : (0, zk.jsx)("div", {
        className: "StudioMonetiseSectionNone",
        children: Qk(`creatorMonetise:none_${Rk}`)
      })
    }

    function YR(kk) {
      var Rk;
      let {
        kind: jk,
        game: Qk,
        assets: Tk,
        canEdit: ck,
        isDeveloper: Uk,
        onProduct: Ak
      } = kk;
      const {
        t: Ck
      } = (0, Yk.D)(), [Lk, Dk] = (0, rk.useState)(void 0), bk = (0, rk.useMemo)((() => (0, kR.i)(Qk.products.filter((kk => kk.kind === jk)))), [Qk.products, jk]), Bk = bk.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Ek.l[jk], Ik = (0, rk.useCallback)((kk => {
        Dk(kk)
      }), []), dk = (0, rk.useCallback)((() => {
        Dk(null)
      }), []), lk = (0, rk.useCallback)((() => {
        Dk(void 0)
      }), []), Sk = void 0 === Lk || null === Lk ? null : null !== (Rk = bk.find((kk => kk.sku === Lk))) && void 0 !== Rk ? Rk : null;
      return (0, zk.jsxs)(Gk.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection",
        children: [(0, zk.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, zk.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, zk.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, zk.jsx)(hk.c, {
                kind: jk
              }), Ck(`creatorMonetise:${jk}sTitle`)]
            }), 0 === bk.length && (0, zk.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: Ck(`creatorMonetise:${jk}sBody`)
            })]
          }), ck && bk.length > 0 && (0, zk.jsxs)(yk.d, {
            className: "CreatorProductListAdd",
            disabled: Bk,
            onClick: dk,
            children: [(0, zk.jsx)(wk.e, {
              name: "plus"
            }), Ck(`creatorMonetise:add_${jk}`)]
          })]
        }), ck && Bk && (0, zk.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Ck(`creatorMonetise:full_${jk}`, {
            count: Ek.l[jk]
          })
        }), 0 === bk.length && (0, zk.jsx)(rR, {
          kind: jk,
          canEdit: ck,
          SF: dk
        }), bk.length > 0 && (0, zk.jsx)("ul", {
          className: "CreatorProductRows",
          children: bk.map((kk => (0, zk.jsx)(RR.d, {
            product: kk,
            assets: Tk,
            isDeveloper: Uk,
            onEdit: ck ? Ik : void 0,
            onProduct: Ak
          }, kk.sku)))
        }), void 0 !== Lk && (null === Lk || null !== Sk) && (0, zk.jsx)(Mk, {
          kind: jk,
          game: Qk,
          product: Sk,
          assets: Tk,
          onSaved: Ak,
          close: lk
        })]
      })
    }
    var QR = jk(4277),
      wR = jk(9451);
    const TR = [{
      id: "gemsAvailable",
      icon: (0, zk.jsx)(QR.h, {}),
      lead: !0
    }, {
      id: "members",
      icon: (0, zk.jsx)(wk.e, {
        name: "user-group"
      })
    }, {
      id: "coresDelegated",
      icon: (0, zk.jsx)(QR.f, {})
    }];

    function cR(kk) {
      let {
        schematicId: Rk,
        hasApproved: jk
      } = kk;
      const {
        t: rk
      } = (0, Yk.D)(), {
        userContext: Qk,
        isUserContextUpdating: Tk
      } = (0, Dk.d)(), ck = (0, wR.f)((async () => {
        const kk = await (0, Ok.h)(Qk, Rk);
        if ("ok" !== kk.outcome) throw new Error(`Creator sales summary answered ${kk.outcome}`);
        return kk.summary
      }), [Qk, Rk], !Tk, "Failed to load creator sales"), yk = "loaded" === ck.status && Object.values(ck.data).some((kk => kk > 0));
      return jk || yk || "error" === ck.status ? (0, zk.jsxs)(Gk.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, zk.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, zk.jsx)(wk.e, {
            name: "coins"
          }), rk("creatorMonetise:salesTitle")]
        }), (0, zk.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: TR.map((kk => {
            let {
              id: Rk,
              icon: jk,
              lead: Yk
            } = kk;
            return (0, zk.jsxs)(Gk.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: Bk()("StudioMonetiseSalesStat", {
                StudioMonetiseSalesStatLead: Yk
              }),
              children: [(0, zk.jsxs)("span", {
                className: "StudioMonetiseSalesStatLabel",
                children: [jk, rk(`creatorMonetise:sales_${Rk}`)]
              }), (0, zk.jsx)("span", {
                className: "StudioMonetiseSalesStatValue",
                children: "loaded" === ck.status ? ck.data[Rk].toLocaleString() : "\u2026"
              }), Yk && "loaded" === ck.status && ck.data.gemsPending > 0 && (0, zk.jsx)("span", {
                className: "StudioMonetiseSalesStatMore",
                children: rk("creatorMonetise:salesPending", {
                  amount: ck.data.gemsPending.toLocaleString()
                })
              })]
            }, Rk)
          }))
        }), "error" === ck.status && (0, zk.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: rk("creatorMonetise:salesFailed")
        })]
      }) : null
    }
    const yR = [];

    function UR() {
      const {
        t: kk
      } = (0, Yk.D)();
      return (0, zk.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, zk.jsx)("p", {
          children: kk("creatorMonetise:enableLine")
        }), (0, zk.jsxs)(yk.j, {
          to: Uk.q.monetise,
          children: [(0, zk.jsx)(wk.e, {
            name: "sparkle"
          }), kk("creatorMonetise:enableButton")]
        })]
      })
    }

    function AR(kk) {
      let {
        schematicId: Rk,
        gameName: jk,
        published: ck,
        isOwner: yk,
        isDeveloper: Uk
      } = kk;
      const {
        t: Ak
      } = (0, Yk.D)(), {
        state: Ck,
        onProduct: Ek
      } = (0, Ok.t)(Rk), Gk = (0, Qk.d)(), Lk = "loaded" === Ck.status ? Ck.data.products : yR, Dk = (0, rk.useMemo)((() => ({
        schematicId: Rk,
        name: jk,
        published: ck,
        products: Lk
      })), [Rk, jk, ck, Lk]);
      if ("loading" === Ck.status) return (0, zk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, zk.jsx)(Tk.c, {})
      });
      if ("error" === Ck.status) return (0, zk.jsx)("div", {
        className: "StudioPageMessage",
        children: Ak("creatorMonetise:productsFailed")
      });
      const bk = Lk.some((kk => "approved" === kk.status)),
        Bk = Uk && !yk && Lk.some((kk => (0, kR.f)(kk, !0)));
      return (0, zk.jsxs)(zk.Fragment, {
        children: [Bk && (0, zk.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: Ak("creatorMonetise:devOnly")
        }), bk && !ck && (0, zk.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, zk.jsx)(wk.e, {
            name: "lock"
          }), Ak("creatorMonetise:gameUnpublished")]
        }), (0, zk.jsx)(cR, {
          schematicId: Rk,
          hasApproved: bk
        }), (0, zk.jsx)(YR, {
          kind: "product",
          game: Dk,
          assets: Gk,
          canEdit: yk,
          isDeveloper: Uk,
          onProduct: Ek
        }), (0, zk.jsx)(YR, {
          kind: "membership",
          game: Dk,
          assets: Gk,
          canEdit: yk,
          isDeveloper: Uk,
          onProduct: Ek
        }), Uk && !yk && (0, zk.jsx)(CR, {
          ownerDbId: Ck.data.ownerDbId
        })]
      })
    }

    function CR(kk) {
      let {
        ownerDbId: Rk
      } = kk;
      const {
        t: jk
      } = (0, Yk.D)();
      return (0, zk.jsxs)(ck.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, Vk.d)(Rk),
        children: [jk("creatorMonetise:creatorDashboard"), (0, zk.jsx)(wk.e, {
          name: "arrow-right"
        })]
      })
    }

    function ER(kk) {
      let {
        isDeveloper: Rk,
        ...jk
      } = kk;
      const {
        t: rk
      } = (0, Yk.D)(), Qk = (0, Ck.h)();
      if ("loading" === Qk.kind) return (0, zk.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, zk.jsx)(Tk.c, {})
      });
      if ("error" === Qk.kind) return (0, zk.jsx)("div", {
        className: "StudioPageMessage",
        children: rk("creatorMonetise:failedToLoad")
      });
      const {
        tab: wk
      } = Qk.status;
      return (0, zk.jsxs)(zk.Fragment, {
        children: ["monetiseManage" === wk && (0, zk.jsx)(AR, {
          ...jk,
          isOwner: !0,
          isDeveloper: Rk
        }), "monetiseRevoked" === wk && (0, zk.jsx)(Ak.c, {
          status: Qk.status
        }), "monetiseOnboarding" === wk && (0, zk.jsx)(UR, {}), null === wk && (0, zk.jsx)("div", {
          className: "StudioPageMessage",
          children: rk("creatorMonetise:notOpenYet")
        })]
      })
    }

    function GR(kk) {
      let {
        isOwner: Rk,
        isDeveloper: jk,
        ...rk
      } = kk;
      return (0, zk.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [Rk && (0, zk.jsx)(ER, {
          ...rk,
          isDeveloper: jk
        }), !Rk && (0, zk.jsx)(AR, {
          ...rk,
          isOwner: !1,
          isDeveloper: jk
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);