export const id = 211;
export const ids = [211];
export const modules = {
  11241: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => xk,
      g: () => lk,
      j: () => ck,
      k: () => Rk
    });
    var Xk = Ck(62),
      Sk = Ck(11247),
      Tk = Ck(7495),
      wk = Ck(1884),
      ik = Ck(5670),
      Gk = Ck(1363),
      Vk = Ck.n(Gk),
      Yk = Ck(21),
      dk = Ck(2251),
      uk = Ck(1874),
      Kk = Ck(2501),
      Qk = Ck(11233),
      Jk = Ck(11266),
      Pk = Ck(1402);

    function xk(kk) {
      let {
        label: ek,
        onClick: Ck,
        checked: Xk,
        circleInfoText: Sk,
        className: ik,
        disabled: Gk,
        note: Yk
      } = kk;
      return (0, Pk.jsxs)("div", {
        "aria-disabled": Gk || void 0,
        "data-pad-focusable": !0,
        className: Vk()("SettingBox CheckboxContainer", {
          [ik]: ik,
          SettingBoxDisabled: Gk
        }),
        onClick: () => {
          Gk || Ck(!Xk)
        },
        children: [(0, Pk.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Pk.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Pk.jsx)(Tk.b, {
              className: "SettingsCheckbox",
              checked: Xk,
              disabled: Gk,
              onChange: () => {}
            })
          }), (0, Pk.jsxs)("div", {
            className: "CheckboxText",
            children: [ek, Sk && (0, Pk.jsx)("span", {
              onClick: kk => kk.stopPropagation(),
              children: (0, Pk.jsx)(wk.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Sk
              })
            })]
          })]
        }), Yk && (0, Pk.jsx)("div", {
          className: "SettingNote",
          children: Yk
        })]
      })
    }

    function ck(kk) {
      let {
        name: ek,
        onChange: Ck,
        min: Sk,
        max: Tk,
        step: ik,
        initValue: Gk,
        circleInfoText: Yk,
        format: dk,
        formatLabel: uk = dk,
        className: Kk,
        padStep: Qk,
        disabled: Jk = !1,
        selectableMax: xk,
        cappedNote: ck,
        cappedNoteOnPush: Ak = !1,
        note: yk,
        onChangeComplete: Rk,
        labelAction: lk
      } = kk;
      const [pk, nk] = (0, Xk.useState)(Gk), fk = (0, Xk.useRef)(Gk), [Zk, ak] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        Gk !== fk.current && ak(!1), fk.current = Gk, nk(Gk)
      }), [Gk]), (0, Xk.useEffect)((() => {
        ak(!1)
      }), [xk]);
      const qk = void 0 !== xk && xk < Tk,
        bk = qk ? {
          "--slider-selectable": (xk - Sk) / (Tk - Sk)
        } : void 0,
        rk = qk && ck && (!Ak || Zk) ? ck : yk,
        Mk = (0, Pk.jsxs)("div", {
          className: "SliderText",
          children: [`${ek}: ${uk?uk(pk):pk}`, Yk && (0, Pk.jsx)(wk.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Yk
          })]
        });
      return (0, Pk.jsxs)("div", {
        className: Vk()("SettingBox SettingsSliderDiv", {
          [Kk]: Kk,
          SettingBoxDisabled: Jk,
          SliderCapped: qk
        }),
        style: bk,
        children: [void 0 === lk && Mk, void 0 !== lk && (0, Pk.jsxs)("div", {
          className: "SliderHeader",
          children: [Mk, lk]
        }), (0, Pk.jsx)("div", {
          className: "SliderDiv",
          children: (0, Pk.jsx)(Uk, {
            value: pk,
            min: Sk,
            max: Tk,
            step: ik,
            onChange: kk => {
              if (qk && kk > xk && ak(!0), qk && kk >= xk && pk === xk) return;
              const ek = qk ? Math.min(kk, xk) : kk;
              qk && ek < xk && ak(!1), fk.current = ek, nk(ek), Ck(ek)
            },
            onChangeComplete: Rk && (() => {
              Rk(fk.current)
            }),
            format: dk,
            padStep: Qk,
            disabled: Jk
          })
        }), rk && (0, Pk.jsx)("div", {
          className: "SettingNote",
          children: rk
        })]
      })
    }
    const Ak = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function yk(kk) {
      var ek;
      return (null !== (ek = String(kk).split(".")[1]) && void 0 !== ek ? ek : "").length
    }

    function Uk(kk) {
      let {
        value: ek,
        min: Ck,
        max: Tk,
        step: wk,
        onChange: ik,
        orientation: Gk,
        reverse: Vk,
        setIsChanging: Yk,
        tooltip: dk,
        labels: uk,
        handleLabel: Kk,
        format: xk,
        onChangeStart: ck,
        onChangeComplete: Uk,
        padStep: Rk,
        disabled: lk = !1
      } = kk;
      const pk = (0, Xk.useRef)(null),
        nk = (0, Xk.useRef)(null);
      (0, Xk.useLayoutEffect)((() => {
        var kk, ek, Ck;
        const Xk = null !== (kk = null === (ek = pk.current) || void 0 === ek ? void 0 : ek.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
        null === Xk || void 0 === Xk || Xk.setAttribute("data-pad-slider", ""), null === Xk || void 0 === Xk || Xk.setAttribute("data-pad-focusable", ""), null === Xk || void 0 === Xk || null === (Ck = Xk.querySelector(".rangeslider__handle")) || void 0 === Ck || Ck.setAttribute("data-pad-slider-handle", ""), nk.current = Xk
      }), []), (0, Xk.useLayoutEffect)((() => {
        var kk, ek;
        lk ? null === (kk = nk.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (ek = nk.current) || void 0 === ek || ek.removeAttribute("aria-disabled")
      }), [lk]);
      const fk = Math.max(yk(wk), yk(Ck)),
        Zk = kk => {
          if (kk >= Tk) return Tk;
          if (kk <= Ck) return Ck;
          const ek = Number((Math.round((kk - Ck) / wk) * wk + Ck).toFixed(fk));
          return Math.min(Tk, Math.max(Ck, ek))
        },
        ak = (0, Xk.useRef)(Uk);
      ak.current = Uk, (0, Xk.useEffect)((() => {
        const kk = pk.current;
        if (!kk) return;
        const ek = kk => {
          var ek;
          Ak.has(kk.key) && (null === (ek = ak.current) || void 0 === ek || ek.call(ak))
        };
        return kk.addEventListener("keyup", ek), () => {
          kk.removeEventListener("keyup", ek)
        }
      }), []);
      const qk = (0, Xk.useRef)(null),
        bk = (0, Xk.useRef)((() => {}));
      bk.current = () => {
        null === Yk || void 0 === Yk || Yk(!1), null === Uk || void 0 === Uk || Uk()
      }, (0, Xk.useLayoutEffect)((() => {
        const kk = qk.current,
          ek = pk.current;
        let Ck = !1;
        const Xk = () => {
            kk.state.active && kk.handleEnd()
          },
          Sk = kk => {
            Ck = Array.from(kk.touches).some((kk => kk.target instanceof Node && ek.contains(kk.target))), "touchcancel" !== kk.type || Ck || Xk()
          },
          Tk = () => {
            Ck || document.hasFocus() || Xk()
          },
          wk = kk => {
            Ck || kk.buttons !== 1 << [0, 2, 1][kk.button] || Xk()
          };
        return ek.addEventListener("touchstart", Sk, !0), ek.addEventListener("touchend", Sk, !0), ek.addEventListener("touchcancel", Sk, !0), window.addEventListener("blur", Tk), document.addEventListener("mousedown", wk, !0), () => {
          ek.removeEventListener("touchstart", Sk, !0), ek.removeEventListener("touchend", Sk, !0), ek.removeEventListener("touchcancel", Sk, !0), window.removeEventListener("blur", Tk), document.removeEventListener("mousedown", wk, !0), document.removeEventListener("mousemove", kk.handleDrag), document.removeEventListener("mouseup", kk.handleEnd), kk.state.active && bk.current()
        }
      }), []);
      const rk = (0, Xk.useRef)(!1);
      return (0, Qk.f)(nk, {
        adjust: kk => {
          if (lk) return;
          const Xk = null !== Rk && void 0 !== Rk ? Rk : Math.max(wk, Math.round((Tk - Ck) / 20 / wk) * wk),
            Sk = Zk(ek + kk * Xk * (Vk ? -1 : 1));
          Sk !== ek && (null === ck || void 0 === ck || ck(), ik(Sk), null === Uk || void 0 === Uk || Uk())
        },
        setFraction: kk => {
          if (lk) return;
          const Xk = Zk(Ck + (Vk ? 1 - kk : kk) * (Tk - Ck));
          Xk !== ek && (rk.current || (rk.current = !0, null === ck || void 0 === ck || ck()), ik(Xk))
        },
        endDrag: () => {
          rk.current && (rk.current = !1, null === Uk || void 0 === Uk || Uk())
        }
      }), (0, Pk.jsx)("div", {
        ref: pk,
        style: {
          display: "contents"
        },
        ...Jk.b,
        children: (0, Pk.jsx)(Sk.d, {
          ref: qk,
          value: ek,
          min: Ck,
          max: Tk,
          step: wk,
          onChange: (kk, ek) => {
            if ("keydown" !== ek.type) {
              if ("mousemove" === ek.type && 0 === ek.buttons) return void qk.current.handleEnd();
              if (qk.current.state.limit <= 0) return
            }
            ik(Zk(kk))
          },
          orientation: Gk,
          reverse: Vk,
          tooltip: dk,
          labels: uk,
          handleLabel: Kk,
          format: xk,
          onChangeStart: () => {
            null === ck || void 0 === ck || ck(), null === Yk || void 0 === Yk || Yk(!0)
          },
          onChangeComplete: () => {
            bk.current()
          }
        })
      })
    }
    async function Rk() {
      const kk = uk.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Yk.b.get("gameState") || (0, dk.t)() ? "confirm" : "cancel"
      });
      !0 === await kk.getResult() && (0, Kk.reloadBloxd)()
    }

    function lk(kk) {
      let {
        label: ek,
        options: Ck,
        value: Xk,
        onChange: Sk,
        circleInfoText: Tk,
        note: Gk
      } = kk;
      return (0, Pk.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Pk.jsxs)("div", {
          className: "SliderText",
          children: [ek, Tk && (0, Pk.jsx)(wk.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Tk
          })]
        }), (0, Pk.jsx)(ik.e, {
          ariaLabel: ek,
          options: Ck,
          value: Xk,
          onChange: Sk
        }), Gk && (0, Pk.jsx)("div", {
          className: "SettingNote",
          children: Gk
        })]
      })
    }
  },
  11220: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Xe
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(62),
      ik = Ck(2092),
      Gk = Ck(11114),
      Vk = Ck(745),
      Yk = Ck(156),
      dk = Ck(2106),
      uk = Ck(2019),
      Kk = Ck(2079),
      Qk = Ck(2007),
      Jk = Ck(1884),
      Pk = Ck(2204),
      xk = Ck(5535),
      ck = Ck(6221),
      Ak = Ck(7735),
      yk = Ck(1414),
      Uk = Ck(2058),
      Rk = Ck(116),
      lk = Ck(1510);
    const pk = Ck.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var nk = Ck(1917),
      fk = Ck(1874),
      Zk = Ck(8025),
      ak = Ck(11109),
      qk = Ck(1402);
    const bk = (0, wk.lazy)((() => Promise.all([Ck.e(155), Ck.e(106), Ck.e(202), Ck.e(203), Ck.e(162), Ck.e(714)]).then((() => Ck(11152))).then((kk => ({
      default: kk.ShaderPackPublishForm
    })))));

    function rk(kk) {
      let {
        details: ek,
        owner: Ck,
        onChanged: Xk
      } = kk;
      const {
        t: Tk
      } = (0, lk.D)(), ik = (0, Kk.useNavigatePreserveSearch)(), {
        userContext: Vk
      } = (0, yk.b)(), [Yk, dk] = (0, wk.useState)(!1), [Jk, Pk] = (0, wk.useState)(null), [xk, ck] = (0, wk.useState)(!1), {
        packId: Ak,
        name: Rk,
        description: pk,
        live: rk
      } = ek;
      async function Mk(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk;
        dk(!0), Pk(null);
        try {
          await kk(), ek()
        } catch (Ck) {
          console.error("Failed to change a shader pack", Ck), Pk((0, ak.t)(Ck, Tk, "shaderPackListing:ownerActionFailed"))
        } finally {
          dk(!1)
        }
      }
      const jk = (0, ak.o)(Vk);
      return (0, qk.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, qk.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Tk("general:manage")
        }), (0, ak.P)(Ck, !(null === rk || void 0 === rk || !rk.renderId), Date.now(), Tk).map((kk => (0, qk.jsxs)("div", {
          className: Sk()("ShaderPackOwnerNotice", {
            Warning: "warning" === kk.tone
          }),
          children: [(0, qk.jsx)(nk.c, {
            name: "warning" === kk.tone ? "triangle-exclamation" : "circle-info"
          }), (0, qk.jsxs)("div", {
            children: [kk.text, kk.detail && (0, qk.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: kk.detail
            })]
          })]
        }, kk.text))), ek.ban && (0, qk.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, qk.jsx)(nk.c, {
            name: "ban"
          }), (0, qk.jsxs)("div", {
            children: ["Banned by ", ek.ban.byName, " on ", new Date(ek.ban.at).toLocaleString()]
          })]
        }), Jk && (0, qk.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Jk
        }), (0, qk.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, qk.jsxs)(Qk._, {
            disabled: Yk,
            onClick: () => {
              !async function() {
                const kk = await fk.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Rk,
                  maxLength: Gk.O,
                  submitText: "general:save",
                  validate: kk => kk.trim().length < Gk.R ? Tk("shaderPackListing:nameTooShort", {
                    min: String(Gk.R)
                  }) : null
                }).getResult();
                "notificationTornDown" !== kk && "submit" === (null === kk || void 0 === kk ? void 0 : kk.type) && kk.value.trim() !== Rk && await Mk((() => Uk.c.updateShaderPack(Vk, {
                  packId: Ak,
                  name: kk.value.trim()
                })))
              }()
            },
            children: [(0, qk.jsx)(nk.c, {
              name: "pen"
            }), " ", Tk("shaderPackListing:rename")]
          }), (0, qk.jsxs)(Qk._, {
            disabled: Yk,
            onClick: () => {
              !async function() {
                const kk = await fk.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: pk,
                  maxLength: Gk.C,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== kk && "submit" === (null === kk || void 0 === kk ? void 0 : kk.type) && kk.value.trim() !== pk && await Mk((() => Uk.c.updateShaderPack(Vk, {
                  packId: Ak,
                  description: kk.value.trim()
                })))
              }()
            },
            children: [(0, qk.jsx)(nk.c, {
              name: "file-lines"
            }), " ", Tk("shaderPackListing:editDescription")]
          }), (0, qk.jsxs)(Qk._, {
            disabled: Yk || Ck.isBanned && !Ck.listed,
            onClick: () => {
              Mk((() => Uk.c.updateShaderPack(Vk, {
                packId: Ak,
                listed: !Ck.listed
              })))
            },
            children: [(0, qk.jsx)(nk.c, {
              name: Ck.listed ? "eye-slash" : "eye"
            }), " ", Tk(Ck.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Ck.isBanned && (0, qk.jsxs)(Qk.d, {
            disabled: Yk,
            onClick: () => {
              ck(!xk)
            },
            children: [(0, qk.jsx)(nk.c, {
              name: "upload"
            }), " ", Tk("shaderPackListing:uploadVersion")]
          }), (0, qk.jsxs)(Qk.V, {
            disabled: Yk || Ck.isBanned,
            onClick: () => {
              !async function() {
                !0 === await fk.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await Mk((() => Uk.c.deleteShaderPack(Vk, Ak)), (() => {
                  ik(`${Zk.f}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, qk.jsx)(nk.c, {
              name: "trash-can"
            }), " ", Tk("general:delete")]
          }), jk && (0, qk.jsxs)(Qk.V, {
            disabled: Yk,
            onClick: () => {
              Mk((() => Uk.c.setShaderPackBanned(Vk, Ak, !Ck.isBanned)))
            },
            children: [(0, qk.jsx)(nk.c, {
              name: Ck.isBanned ? "circle-check" : "ban"
            }), " ", Ck.isBanned ? "Unban" : "Ban"]
          })]
        }), xk && (0, qk.jsx)(wk.Suspense, {
          fallback: (0, qk.jsx)(uk.b, {}),
          children: (0, qk.jsx)(bk, {
            existing: {
              packId: Ak,
              name: Rk,
              description: pk
            },
            onPublished: () => {
              ck(!1), Xk()
            }
          })
        })]
      })
    }
    var Mk = Ck(83),
      jk = Ck(2713),
      Lk = Ck(1596),
      zk = Ck(11233),
      hk = Ck(1522),
      Dk = Ck(11128),
      Ek = Ck(11122),
      sk = Ck(11135),
      Ik = Ck(1579),
      tk = Ck(2002);

    function Wk(kk) {
      let {
        item: ek
      } = kk;
      const {
        t: Ck
      } = (0, lk.D)(), [Xk] = (0, Dk.f)(), [Sk, Tk] = (0, wk.useState)(Xk), [ik, Vk] = (0, wk.useState)(!1), [Yk, dk] = (0, wk.useState)(!1), {
        s3Url: uk
      } = hk.clientSideServerUrls, {
        width: Kk,
        height: Qk
      } = Gk.E.large, Jk = (0, Gk.H)(uk, ek, Sk, "large"), {
        renderVersion: Pk
      } = ek;
      return (0, qk.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, qk.jsx)(sk.e, {
          selected: Sk,
          onSelect: kk => {
            Tk(kk), Vk(!1)
          },
          imageUrl: kk => (0, Gk.H)(uk, ek, kk, "thumb")
        }), (0, qk.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!ik && (0, qk.jsxs)(Ik.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Pk ? void 0 : Ck("shaderPackListing:fullSize"),
            disabled: null === Pk,
            onClick: () => {
              dk(!0)
            },
            children: [(0, qk.jsx)("img", {
              src: Jk,
              width: Kk,
              height: Qk,
              alt: Ck(ak.V[Sk]),
              draggable: !1
            }), (0, qk.jsx)(Ek.c, {
              item: ek
            })]
          }), !ik && null !== Pk && (0, qk.jsxs)(Ok, {
            side: "Right",
            onClick: () => {
              Vk(!0)
            },
            children: [(0, qk.jsx)(nk.c, {
              name: "arrows-left-right"
            }), " ", Ck("shaderPackListing:compare")]
          }), ik && null !== Pk && (0, qk.jsx)(mk, {
            item: ek,
            packUrl: Jk,
            baselineUrl: (0, Gk.y)(uk, Pk, Sk, "large")
          }), ik && (0, qk.jsx)(Ok, {
            side: "Left",
            onClick: () => {
              Vk(!1)
            },
            children: Ck("shaderPackListing:withPack")
          }), ik && (0, qk.jsx)(Ok, {
            side: "Right",
            onClick: () => {
              Vk(!1)
            },
            children: Ck("shaderPackListing:withoutPack")
          })]
        }), Yk && (0, qk.jsx)(Hk, {
          fullUrl: (0, Gk.H)(uk, ek, Sk, "full"),
          largeUrl: Jk,
          alt: Ck(ak.V[Sk]),
          onClose: () => {
            dk(!1)
          }
        })]
      })
    }

    function Hk(kk) {
      let {
        fullUrl: ek,
        largeUrl: Ck,
        alt: Xk,
        onClose: Sk
      } = kk;
      const Tk = (0, wk.useRef)(null);
      return (0, Lk.n)("popup", Tk, Sk), (0, wk.useEffect)((() => {
        function kk(kk) {
          "Escape" === kk.key && (kk.stopPropagation(), Sk())
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [Sk]), (0, Mk.createPortal)((0, qk.jsxs)("div", {
        ref: Tk,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: Sk,
        children: [(0, qk.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: ek,
          alt: Xk,
          draggable: !1,
          style: {
            backgroundImage: `url(${Ck})`
          }
        }), (0, qk.jsx)(Qk.h, {
          className: "ShaderPackFullSizeClose",
          onClick: Sk
        })]
      }), (0, tk.d)())
    }
    const vk = 5;

    function mk(kk) {
      let {
        item: ek,
        packUrl: Ck,
        baselineUrl: Xk
      } = kk;
      const {
        t: Sk
      } = (0, lk.D)(), [Tk, ik] = (0, wk.useState)(50), Vk = (0, wk.useRef)(!1), Yk = (0, wk.useRef)(null), {
        width: dk,
        height: uk
      } = Gk.E.large;

      function Kk(kk) {
        ik((ek => (0, jk.b)(ek + kk, 0, 100)))
      }

      function Qk(kk) {
        const ek = kk.currentTarget.getBoundingClientRect();
        ik((0, jk.b)((kk.clientX - ek.left) / ek.width * 100, 0, 100))
      }
      return (0, zk.f)(Yk, {
        adjust: kk => {
          Kk(kk * vk)
        },
        setFraction: kk => {
          ik(100 * kk)
        },
        endDrag: () => {}
      }), (0, qk.jsxs)(Ik.e, {
        level: 3,
        surface: "raised",
        ref: Yk,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Sk("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Tk),
        style: {
          "--split": `${Tk}%`
        },
        onKeyDown: function(kk) {
          const ek = "ArrowLeft" === kk.key ? -vk : "ArrowRight" === kk.key ? vk : 0;
          0 !== ek && (kk.preventDefault(), Kk(ek))
        },
        onPointerDown: kk => {
          Vk.current = !0, kk.currentTarget.setPointerCapture(kk.pointerId), Qk(kk)
        },
        onPointerMove: kk => {
          Vk.current && Qk(kk)
        },
        onPointerUp: () => {
          Vk.current = !1
        },
        onPointerCancel: () => {
          Vk.current = !1
        },
        children: [(0, qk.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Xk,
          width: dk,
          height: uk,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Ck})`
          }
        }), (0, qk.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, qk.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Ck,
          width: dk,
          height: uk,
          alt: "",
          draggable: !1
        }), (0, qk.jsx)(Ek.c, {
          item: ek,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Ok(kk) {
      let {
        side: ek,
        onClick: Ck,
        children: Xk
      } = kk;
      return (0, qk.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${ek}`,
        onClick: Ck,
        children: (0, qk.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Xk
        })
      })
    }
    var gk = Ck(11241),
      Nk = Ck(1004),
      Bk = Ck(1100),
      Fk = Ck(11207);
    const ke = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function ee(kk) {
      const {
        userContext: ek
      } = (0, yk.b)(), [Xk, Sk] = (0, wk.useState)(null), [Tk, ik] = (0, wk.useState)(!1), [Gk, Vk] = (0, wk.useState)(!1), [Yk, dk] = (0, wk.useState)(null), uk = null === kk || void 0 === kk ? void 0 : kk.packId, Kk = null === kk || void 0 === kk ? void 0 : kk.sourceHash;
      return (0, wk.useEffect)((() => {
        if (ik(!1), dk(null), void 0 === uk) return;
        let kk = !1;
        return Promise.all([(0, Rk.hasUsableWebGpuAdapter)(), (0, Fk.e)()]).then((ek => {
          let [Ck, Xk] = ek;
          var Tk;
          kk || (Sk(Ck), ik((null === Xk || void 0 === Xk || null === (Tk = Xk.listing) || void 0 === Tk ? void 0 : Tk.packId) === uk && Xk.listing.sourceHash === Kk))
        })).catch((ek => {
          console.error("Failed to check whether this shader pack can be used", ek), kk || Sk(!1)
        })), () => {
          kk = !0
        }
      }), [uk, Kk]), {
        webGpuUsable: Xk,
        inUse: Tk,
        busy: Gk,
        errorKey: Yk,
        use: () => {
          null !== kk && async function(kk) {
            Vk(!0), dk(null);
            try {
              const {
                installListedShaderPack: Xk
              } = await Promise.all([Ck.e(106), Ck.e(202), Ck.e(203), Ck.e(164)]).then((() => Ck(44573))), Sk = await Xk({
                packId: kk.packId,
                sourceHash: kk.sourceHash,
                name: kk.name,
                ownerName: kk.ownerName,
                description: kk.description
              });
              if ("failed" === Sk.kind) return void dk(ke[Sk.reason]);
              ik(!0), Uk.c.recordShaderPackDownload(ek, kk.packId).catch((kk => {
                console.error("Failed to count a shader pack's download", kk)
              })), (0, gk.k)()
            } catch (Xk) {
              console.error("Failed to use the shader pack", Xk), dk("shaderPack:unexpectedError")
            } finally {
              Vk(!1)
            }
          }(kk)
        }
      }
    }

    function Ce(kk) {
      let {
        packUse: ek
      } = kk;
      const {
        t: Ck
      } = (0, lk.D)(), {
        webGpuUsable: Xk,
        inUse: Sk,
        busy: Tk,
        errorKey: wk,
        use: ik
      } = ek, Gk = (0, Bk.c)(), Vk = Sk && !Gk;
      return (0, qk.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, qk.jsxs)(Qk.i, {
          disabled: !0 !== Xk || Sk || Gk,
          loading: Tk,
          onClick: ik,
          children: [(0, qk.jsx)(nk.c, {
            name: Vk ? "check" : "download"
          }), " ", Ck(Vk ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Gk && (0, qk.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ck("shaderPack:pausedOnIos")
        }), !Gk && !1 === Xk && (0, qk.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ck((0, Nk.e)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), wk && (0, qk.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Ck(wk)
        })]
      })
    }

    function Xe() {
      var kk;
      const {
        t: ek
      } = (0, lk.D)(), {
        packId: Ck
      } = (0, ik.F)(), {
        userContext: Xk,
        isUserContextUpdating: Gk
      } = (0, yk.b)(), [Vk, Yk] = (0, wk.useState)(null), [Kk, Jk] = (0, wk.useState)(null), [xk, ck] = (0, wk.useState)(0), Rk = (0, wk.useRef)(0), {
        label: pk,
        goBack: nk
      } = (0, Zk.h)();
      (0, Ak.c)(nk), (0, wk.useEffect)((() => {
        if (Gk || void 0 === Ck) return;
        const kk = ++Rk.current;
        Jk(null), Uk.c.getShaderPack(Xk, Ck).then((ek => {
          Rk.current === kk && Yk(ek)
        })).catch((ek => {
          Rk.current === kk && (console.error("Failed to get the shader pack", ek), Yk(null), Jk({
            error: ek
          }))
        }))
      }), [Ck, Xk, Gk, xk]);
      const fk = () => {
          ck((kk => kk + 1))
        },
        bk = (null === Vk || void 0 === Vk ? void 0 : Vk.packId) === Ck ? Vk : null,
        Mk = (0, Dk.i)(),
        jk = ee(null !== (kk = null === bk || void 0 === bk ? void 0 : bk.live) && void 0 !== kk ? kk : null),
        Lk = null !== bk && void 0 !== bk && bk.live ? (0, qk.jsx)(Se, {
          item: bk.live,
          favourites: Mk,
          packUse: jk
        }) : null;
      return (0, qk.jsxs)("article", {
        className: Sk()("ShaderPackInformation AnimFadeIn", (0, Tk.o)()),
        children: [null !== bk && (0, qk.jsx)(Pk.e, {
          meta: (0, dk.R)(bk.name)
        }), (0, qk.jsx)(Qk.b, {
          onClick: nk,
          children: pk
        }), null === bk && null === Kk && (0, qk.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, qk.jsx)(uk.b, {})
        }), null !== Kk && (0, qk.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ak.t)(Kk.error, ek, "shaderPackListing:loadPackFailed"), (0, qk.jsx)(Qk.d, {
            onClick: fk,
            children: ek("general:tryAgain")
          })]
        }), null !== bk && null === Kk && (0, qk.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, qk.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, qk.jsx)("h1", {
              className: "FullyFancyText",
              children: bk.name
            }), Lk]
          }), bk.live && (0, qk.jsx)(Wk, {
            item: bk.live
          }), bk.live && (0, qk.jsx)(oe, {
            item: bk.live,
            ownerPreview: bk.ownerPreview,
            bloxdhubSlug: bk.bloxdhubSlug,
            actions: Lk
          }), bk.owner && (0, qk.jsx)(rk, {
            details: bk,
            owner: bk.owner,
            onChanged: fk
          })]
        })]
      })
    }

    function Se(kk) {
      let {
        item: ek,
        favourites: Ck,
        packUse: Xk
      } = kk;
      const Sk = Ck.isFavourite(ek.packId);
      return (0, qk.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Rk.featureFlags.settings.canUseShaderPacks && (0, qk.jsx)(Ce, {
          packUse: Xk
        }), (0, qk.jsx)(Qk.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Ck.toggle(ek.packId)
          },
          isLiked: !0 === Sk,
          isLoading: null === Sk
        })]
      })
    }

    function oe(kk) {
      let {
        item: ek,
        ownerPreview: Ck,
        bloxdhubSlug: Xk,
        actions: Sk
      } = kk;
      const {
        t: Tk
      } = (0, lk.D)(), wk = (0, ck.q)(), ik = null === Xk ? null : (0, Gk.g)(Xk);
      return (0, qk.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [ek.description && (0, qk.jsx)("p", {
          className: "ShaderPackDescription",
          children: ek.description
        }), (0, qk.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Ck || null !== ik) && (0, qk.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Ck ? (0, qk.jsxs)(qk.Fragment, {
              children: [(0, qk.jsx)(xk.g, {
                playerSocialPreview: Ck,
                showLocation: !1,
                linkToProfile: !0
              }), null !== ik && (0, qk.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: ik,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, qk.jsx)("img", {
                  src: pk,
                  alt: Gk.e
                })
              })]
            }) : (0, qk.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: ik,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Gk.e, (0, qk.jsx)("img", {
                src: pk,
                alt: ""
              })]
            })
          }), ak.w.filter((kk => ek.features.includes(kk))).map((kk => (0, qk.jsx)(Kk.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ak.C)(kk),
            children: Tk(ak.E[kk])
          }, kk)))]
        }), Sk, (0, qk.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, qk.jsxs)("div", {
            children: [(0, qk.jsx)("dt", {
              children: Tk("shaderPackListing:downloads")
            }), (0, qk.jsx)("dd", {
              children: (0, Vk.K)(ek.downloads)
            })]
          }), (0, qk.jsx)(Te, {
            label: Tk("shaderPackListing:updated"),
            time: ek.listedUpdatedAt,
            now: wk
          }), (0, qk.jsx)(Te, {
            label: Tk("shaderPackListing:created"),
            time: ek.publishedAt,
            now: wk
          }), null !== ek.gpuCost && (0, qk.jsxs)("div", {
            children: [(0, qk.jsx)("dt", {
              children: Tk("shaderPackListing:lag")
            }), (0, qk.jsx)("dd", {
              children: Tk("shaderPackListing:lagPercent", {
                percent: String((0, ak.M)(ek.gpuCost))
              })
            })]
          }), (0, qk.jsxs)("div", {
            children: [(0, qk.jsx)("dt", {
              children: Tk("shaderPackListing:size")
            }), (0, qk.jsx)("dd", {
              children: Tk("shaderPackListing:sizeValue", {
                kilobytes: String((0, ak.I)(ek.sourceBytes))
              })
            })]
          }), (0, qk.jsxs)("div", {
            children: [(0, qk.jsx)("dt", {
              children: Tk("shaderPackListing:files")
            }), (0, qk.jsx)("dd", {
              children: ek.fileCount
            })]
          })]
        })]
      })
    }

    function Te(kk) {
      let {
        label: ek,
        time: Ck,
        now: Xk
      } = kk;
      const {
        t: Sk,
        selectedLanguage: Tk
      } = (0, lk.D)(), wk = new Date(Ck);
      let ik = wk.toLocaleDateString();
      if (Xk - Ck <= 30 * Yk.f) {
        const kk = (0, lk.r)(Tk.code, "shaderPackListing:timeAgo");
        ik = Sk("shaderPackListing:timeAgo", {
          time: (0, Yk.X)(kk, Ck, Xk)
        })
      }
      return (0, qk.jsx)(Jk.g, {
        tooltipInner: wk.toLocaleString(),
        children: (0, qk.jsxs)("div", {
          children: [(0, qk.jsx)("dt", {
            children: ek
          }), (0, qk.jsx)("dd", {
            children: ik
          })]
        })
      })
    }
  },
  11266: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => dk
    });
    var Xk = Ck(62);
    const Sk = "data-tab-swipe-ignore",
      Tk = {
        [Sk]: ""
      },
      wk = 60,
      ik = 2.5,
      Gk = 700,
      Vk = 24,
      Yk = `input, textarea, select, [contenteditable], [${Sk}]`;

    function dk(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck, (0, Xk.useEffect)((() => {
        const Ck = kk.current;
        if (!ek || null === Ck) return;
        let Xk = null;
        const Tk = kk => {
            Xk = null;
            const ek = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || ek.clientX < Vk || ek.clientX > window.innerWidth - Vk || null !== kk.target.closest(Yk) || (Xk = {
              x: ek.clientX,
              y: ek.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          dk = kk => {
            const ek = Xk;
            if (Xk = null, null === ek || kk.touches.length > 0 || kk.timeStamp - ek.time > Gk) return;
            const Tk = kk.changedTouches[0],
              Vk = Tk.clientX - ek.x,
              Yk = Tk.clientY - ek.y;
            Math.abs(Vk) >= wk && Math.abs(Vk) >= ik * Math.abs(Yk) && ! function(kk, ek) {
              for (let Ck = kk; null !== Ck && Ck !== ek; Ck = Ck.parentElement)
                if (Ck.scrollWidth > Ck.clientWidth + 1) {
                  const kk = getComputedStyle(Ck).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(ek.target, Ck) && Sk.current(Vk < 0 ? 1 : -1)
          },
          uk = () => {
            Xk = null
          };
        return Ck.addEventListener("touchstart", Tk, {
          passive: !0
        }), Ck.addEventListener("touchend", dk, {
          passive: !0
        }), Ck.addEventListener("touchcancel", uk, {
          passive: !0
        }), () => {
          Ck.removeEventListener("touchstart", Tk), Ck.removeEventListener("touchend", dk), Ck.removeEventListener("touchcancel", uk)
        }
      }), [kk, ek])
    }
  },
  11233: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => wk
    });
    var Xk = Ck(62);
    const Sk = new WeakMap,
      Tk = kk => {
        var ek;
        const Ck = kk.closest("[data-pad-slider]");
        return Ck && null !== (ek = Sk.get(Ck)) && void 0 !== ek ? ek : null
      },
      wk = (kk, ek) => {
        const Ck = (0, Xk.useRef)(ek);
        Ck.current = ek, (0, Xk.useEffect)((() => {
          if (kk.current) return ((kk, ek) => (Sk.set(kk, ek), () => {
            Sk.get(kk) === ek && Sk.delete(kk)
          }))(kk.current, {
            adjust: kk => {
              Ck.current.adjust(kk)
            },
            setFraction: kk => {
              Ck.current.setFraction(kk)
            },
            endDrag: () => {
              Ck.current.endDrag()
            }
          })
        }), [kk])
      }
  },
  11207: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(34);
    const Sk = "shaderPack";
    async function Tk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Xk.d.getItem(Sk, ek)) && void 0 !== kk ? kk : null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);