export const id = 128;
export const ids = [128, 133];
export const modules = {
  6234: (rr, Lr, tr) => {
    var pr = tr(6236);

    function sr() {}

    function Kr() {}
    Kr.resetWarningCache = sr, rr.exports = function() {
      function rr(rr, Lr, tr, sr, Kr, Cr) {
        if (Cr !== pr) {
          var br = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw br.name = "Invariant Violation", br
        }
      }

      function Lr() {
        return rr
      }
      rr.isRequired = rr;
      var tr = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Lr,
        element: rr,
        elementType: rr,
        instanceOf: Lr,
        node: rr,
        objectOf: Lr,
        oneOf: Lr,
        oneOfType: Lr,
        shape: Lr,
        exact: Lr,
        checkPropTypes: Kr,
        resetWarningCache: sr
      };
      return tr.PropTypes = tr, tr
    }
  },
  6228: (rr, Lr, tr) => {
    rr.exports = tr(6234)()
  },
  6236: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  6305: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      e: () => Sr
    });
    var pr = tr(72),
      sr = tr(1678),
      Kr = tr(1317),
      Cr = tr(107),
      br = tr(4686),
      kr = tr(1423);

    function Sr() {
      return !(0, Cr.isMobile)()
    }

    function Rr(rr) {
      let {
        disabled: Lr,
        openFolderPicker: tr,
        onFiles: Cr
      } = rr;
      const {
        t: Rr
      } = (0, Kr.z)(), Nr = (0, pr.useRef)(null);
      return (0, kr.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kr.jsx)("input", {
          ref: Nr,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(rr) {
            const Lr = Array.from(rr.target.files);
            rr.target.value = "", Cr(Lr)
          }
        }), Sr() && (0, kr.jsx)(sr.d, {
          disabled: Lr,
          onClick: tr,
          children: Rr("general:chooseFolder")
        }), (0, kr.jsx)(sr.d, {
          disabled: Lr,
          onClick: () => {
            (0, br.f)(Nr.current)
          },
          children: Rr("general:chooseZip")
        })]
      })
    }
  },
  6299: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr,
      i: () => Kr
    });
    var pr = tr(4163);
    const sr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];

    function Kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pr = {};
      for (const sr in tr) pr[sr] = `\0${sr}\0`;
      return rr(Lr, pr).replace(/\0(\w+)\0/g, ((rr, Lr) => tr[Lr]))
    }

    function Cr(rr) {
      return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
    }

    function br(rr) {
      const Lr = new Map(rr.map((rr => [kr(rr).join("."), rr])));
      if (0 === Lr.size) return [];
      const tr = Rr([...Lr.values()]);
      return 0 === tr[0].length ? [] : tr
    }

    function kr(rr) {
      return sr.map((Lr => Lr(rr)))
    }
    const Sr = sr.map((rr => new Set(pr.h.map(rr)).size));

    function Rr(rr) {
      const Lr = sr.map((Lr => new Set(rr.map(Lr)))),
        tr = Lr.reduce(((rr, Lr) => rr * Lr.size), 1),
        pr = Lr.every(((rr, Lr) => 1 === rr.size || rr.size === Sr[Lr]));
      if (tr === rr.length && pr) return [sr.filter(((rr, tr) => 1 === Lr[tr].size)).map((Lr => Lr(rr[0])))];
      let Kr = null;
      for (let Cr = 0; Cr < sr.length; Cr++) {
        if (1 === Lr[Cr].size) continue;
        const tr = Nr(rr, sr[Cr]).flatMap(Rr);
        (null === Kr || tr.length < Kr.length) && (Kr = tr)
      }
      return Kr
    }

    function Nr(rr, Lr) {
      const tr = new Map;
      for (const sr of rr) {
        var pr;
        const rr = Lr(sr);
        tr.set(rr, [...null !== (pr = tr.get(rr)) && void 0 !== pr ? pr : [], sr])
      }
      return [...tr.values()]
    }
  },
  7878: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      ShaderPackPublishForm: () => wr
    });
    var pr = tr(72),
      sr = tr(7848),
      Kr = tr(200),
      Cr = tr(4168),
      br = tr(1554),
      kr = tr(1678),
      Sr = tr(1920),
      Rr = tr(1239),
      Nr = tr(7884),
      yr = tr(7888),
      qr = tr(1716),
      Br = tr(1317),
      ar = tr(7898),
      er = tr(7930),
      Zr = tr(7840),
      vr = tr(1423);

    function wr(rr) {
      var Lr, tr, Nr;
      let {
        existing: wr,
        onPublished: jr
      } = rr;
      const {
        t: cr
      } = (0, Br.z)(), {
        userContext: lr,
        isUserContextUpdating: fr
      } = (0, Rr.b)(), [ur, Hr] = (0, pr.useState)(null), [Er, Yr] = (0, pr.useState)(0), [Fr, ir] = (0, pr.useState)(null !== (Lr = null === wr || void 0 === wr ? void 0 : wr.name) && void 0 !== Lr ? Lr : ""), nr = (0, pr.useRef)(Fr), Dr = (0, pr.useRef)(""), Tr = rr => {
        nr.current = rr, ir(rr)
      }, [Jr, Wr] = (0, pr.useState)(null !== (tr = null === wr || void 0 === wr ? void 0 : wr.description) && void 0 !== tr ? tr : ""), Pr = (0, pr.useRef)(Jr), or = (0, pr.useRef)(""), Or = rr => {
        Pr.current = rr, Wr(rr)
      }, [Ar, dr] = (0, pr.useState)(!1), {
        loading: Ir,
        error: Xr,
        setError: Mr,
        onFiles: hr
      } = (0, yr.e)((async rr => {
        const Lr = await (0, ar.loadPageShaderPackCompiler)();
        if (!Lr) return void Mr(cr("shaderPack:compilerUnavailable"));
        const tr = await (0, er.f)(Lr, rr.files);
        if (Hr({
            pack: rr,
            validation: tr,
            sourceBytes: (0, Cr.x)(rr.files)
          }), !wr) {
          var pr;
          if ("" !== nr.current.trim() && nr.current !== Dr.current || (Dr.current = (0, sr.V)(rr.manifest.name.trim(), sr.z), Tr(Dr.current)), "" === Pr.current.trim() || Pr.current === or.current) or.current = (0, sr.V)((null !== (pr = rr.manifest.description) && void 0 !== pr ? pr : "").trim(), sr.q), Or(or.current);
          Yr((rr => rr + 1))
        }
      })), mr = !fr && !lr.isLoggedIn() && !Kr.b.offlineMode, Gr = Fr.trim(), Qr = Gr.length < sr.C, Vr = null !== ur && !1 !== (null === (Nr = ur.validation) || void 0 === Nr ? void 0 : Nr.ok) && !Ir && !Qr && !mr && !fr;
      return (0, vr.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, vr.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: wr ? cr("shaderPackListing:uploadIntro", {
            minutes: String(sr.J / 6e4)
          }) : cr("shaderPackListing:publishIntro")
        }), (0, vr.jsx)(gr, {}), mr && (0, vr.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: cr("shaderPackListing:publishNeedsLogin")
        }), (0, vr.jsx)(yr.b, {
          busy: Ir,
          disabled: Ir || Ar,
          onFiles: rr => {
            Hr(null), hr(rr)
          }
        }), ur && (0, vr.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, vr.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ur.pack.manifest.name
          }), (0, vr.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [cr("shaderPackListing:sizeValue", {
              kilobytes: String((0, Zr.M)(ur.sourceBytes))
            }), " \xb7", " ", cr("shaderPackListing:filesValue", {
              files: String(ur.pack.files.length)
            })]
          }), (0, vr.jsx)(xr, {
            picked: ur
          })]
        }), !wr && (0, vr.jsxs)(vr.Fragment, {
          children: [(0, vr.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, vr.jsx)("span", {
              children: cr("general:name")
            }), (0, vr.jsx)(Sr.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Fr,
              maxLength: sr.z,
              onValueChange: Tr
            }, Er), ur && Qr && (0, vr.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: cr("shaderPackListing:nameTooShort", {
                min: String(sr.C)
              })
            })]
          }), (0, vr.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, vr.jsx)("span", {
              children: cr("general:description")
            }), (0, vr.jsx)(Sr.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Jr,
              maxLength: sr.q,
              onValueChange: Or,
              useTextarea: !0
            }, Er)]
          })]
        }), Xr && (0, vr.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Xr
        }), (0, vr.jsxs)(kr.j, {
          className: "ShaderPackPublishButton",
          disabled: !Vr,
          loading: Ar,
          onClick: () => {
            !async function() {
              var rr;
              if (!ur) return;
              const {
                name: Lr,
                description: tr
              } = null !== wr && void 0 !== wr ? wr : {
                name: Gr,
                description: Jr.trim()
              }, pr = {
                packId: null !== (rr = null === wr || void 0 === wr ? void 0 : wr.packId) && void 0 !== rr ? rr : null,
                name: Lr,
                description: tr,
                apiVersion: ur.pack.manifest.apiVersion,
                files: (0, Cr.t)(ur.pack.files),
                keepCircleShadows: !0 === ur.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(pr)).byteLength > 1024 * sr.R) Mr(cr("shaderPackListing:publishTooBig", {
                kilobytes: String(sr.R)
              }));
              else {
                dr(!0), Mr(null);
                try {
                  jr(await qr.c.publishShaderPack(lr, pr))
                } catch (Kr) {
                  console.error("Failed to publish the shader pack", Kr), Mr((0, Zr.v)(Kr, cr, "shaderPackListing:publishFailed"))
                } finally {
                  dr(!1)
                }
              }
            }()
          },
          children: [(0, vr.jsx)(br.d, {
            name: "upload"
          }), " ", cr(wr ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function xr(rr) {
      let {
        picked: Lr
      } = rr;
      const {
        t: tr
      } = (0, Br.z)(), {
        validation: pr
      } = Lr;
      return null === pr ? (0, vr.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: tr("shaderPackListing:publishUnchecked")
      }) : pr.ok ? (0, vr.jsxs)(vr.Fragment, {
        children: [(0, vr.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, vr.jsx)(br.d, {
            name: "circle-check"
          }), " ", tr("shaderPackListing:publishReady")]
        }), pr.offInStrict.length > 0 && (0, vr.jsxs)(vr.Fragment, {
          children: [(0, vr.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, vr.jsx)(br.d, {
              name: "triangle-exclamation"
            }), " ", tr("shaderPack:offInStrict")]
          }), (0, vr.jsx)(Nr.c, {
            diagnostics: pr.offInStrict,
            t: tr
          })]
        })]
      }) : (0, vr.jsxs)(vr.Fragment, {
        children: [(0, vr.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, vr.jsx)(br.d, {
            name: "triangle-exclamation"
          }), " ", tr("shaderPackListing:publishHasErrors")]
        }), (0, vr.jsx)(Nr.c, {
          diagnostics: pr.errors,
          more: pr.moreErrors,
          t: tr
        })]
      })
    }
    const jr = "\0";

    function gr() {
      const {
        t: rr
      } = (0, Br.z)(), [Lr, tr] = rr("shaderPackListing:bloxdhubHelp", {
        site: jr
      }).split(jr);
      return (0, vr.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Lr, (0, vr.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: sr.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: sr.c
        }), tr]
      })
    }
  },
  7873: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Rr
    });
    var pr = tr(1735),
      sr = tr(1678),
      Kr = tr(1317),
      Cr = tr(7878),
      br = tr(7855),
      kr = tr(7840),
      Sr = tr(1423);

    function Rr() {
      const {
        t: rr
      } = (0, Kr.z)(), Lr = (0, pr.useNavigatePreserveSearch)();
      return (0, br.b)(), (0, Sr.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Sr.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Sr.jsx)(sr.b, {
            onClick: () => {
              Lr(kr.S)
            },
            children: rr("shaderPackListing:backToPacks")
          })
        }), (0, Sr.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: rr("shaderPackListing:publishTitle")
        }), (0, Sr.jsx)(Cr.ShaderPackPublishForm, {
          existing: null,
          onPublished: rr => {
            Lr((0, kr.Z)(rr.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  7855: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      f: () => qr,
      i: () => Nr,
      m: () => Br
    });
    var pr = tr(72),
      sr = tr(7848),
      Kr = tr(1716),
      Cr = tr(7840),
      br = tr(7860),
      kr = tr(1239);
    const Sr = "shaderPackListingView",
      Rr = "shaderPackListingFilterOpen";

    function Nr() {
      var rr;
      const [Lr, tr] = (0, br.d)(Sr, sr.F[0]);
      return [null !== (rr = sr.F.find((rr => rr === Lr))) && void 0 !== rr ? rr : sr.F[0], tr]
    }

    function yr() {
      (0, pr.useEffect)((() => () => {
        window.location.pathname.startsWith(Cr.S) || (0, Cr.i)()
      }), [])
    }

    function qr() {
      return (0, br.d)(Rr, !1)
    }

    function Br() {
      const {
        userContext: rr,
        isUserContextUpdating: Lr
      } = (0, kr.b)(), [tr, sr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(new Set);

      function br(rr, Lr) {
        sr((tr => {
          const pr = new Set(tr);
          return Lr ? pr.add(rr) : pr.delete(rr), pr
        }))
      }
      return (0, pr.useEffect)((() => {
        if (Lr) return;
        let tr = !1;
        return Kr.c.getFavouriteShaderPacks(rr).then((rr => {
          tr || sr(new Set(rr))
        })).catch((rr => {
          console.error("Failed to get favourite shader packs", rr), tr || sr(new Set)
        })), () => {
          tr = !0
        }
      }), [rr, Lr]), {
        isFavourite: rr => null === tr ? null : tr.has(rr),
        toggle: function(Lr) {
          if (null === tr || Cr.current.has(Lr)) return;
          Cr.current.add(Lr);
          const pr = !tr.has(Lr);
          br(Lr, pr), (pr ? Kr.c.favouriteShaderPack(rr, Lr) : Kr.c.unfavouriteShaderPack(rr, Lr)).catch((rr => {
            console.error("Failed to change a favourite shader pack", rr), br(Lr, !pr)
          })).finally((() => {
            Cr.current.delete(Lr)
          }))
        }
      }
    }
  },
  7840: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => Dr,
      A: () => Zr,
      B: () => Hr,
      F: () => Rr,
      G: () => Yr,
      I: () => ar,
      M: () => Pr,
      O: () => Jr,
      S: () => Cr,
      V: () => Wr,
      Z: () => kr,
      _: () => br,
      c: () => vr,
      d: () => fr,
      db: () => Tr,
      g: () => er,
      hb: () => wr,
      i: () => yr,
      j: () => Nr,
      kb: () => Er,
      m: () => Fr,
      p: () => qr,
      r: () => ir,
      v: () => or,
      w: () => Br
    });
    var pr = tr(7848),
      sr = tr(160),
      Kr = tr(5704);
    const Cr = "/shader-packs",
      br = `${Cr}/publish`;

    function kr(rr) {
      return `${Cr}/${encodeURIComponent(rr)}`
    }
    let Sr = null;

    function Rr(rr) {
      Sr = rr
    }

    function Nr() {
      return Sr
    }

    function yr() {
      Sr = null
    }

    function qr(rr) {
      return rr.playerHasRank("developer") || rr.playerHasRank("admin")
    }
    const Br = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      ar = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function er(rr, Lr) {
      return rr.withFeatures.includes(Lr) ? "with" : rr.withoutFeatures.includes(Lr) ? "without" : null
    }

    function Zr(rr) {
      return null === rr ? "with" : "with" === rr ? "without" : null
    }

    function vr(rr) {
      return "with" === rr ? "only" : null === rr ? "include" : void 0
    }

    function wr(rr, Lr) {
      const tr = er(rr, Lr),
        pr = rr => rr.filter((rr => rr !== Lr));
      return {
        withFeatures: null === tr ? [...rr.withFeatures, Lr] : pr(rr.withFeatures),
        withoutFeatures: "with" === tr ? [...rr.withoutFeatures, Lr] : pr(rr.withoutFeatures)
      }
    }
    const xr = "section",
      jr = "sort",
      gr = "filters",
      cr = "q",
      lr = "banned",
      fr = "popular",
      ur = "strict";

    function Hr(rr) {
      var Lr, tr, sr;
      const Cr = rr.get(xr),
        br = (null !== (Lr = rr.get(gr)) && void 0 !== Lr ? Lr : ur).split(","),
        kr = rr.get(lr);
      return {
        section: "favourites" === Cr || "mine" === Cr ? Cr : "explore",
        sort: null !== (tr = pr.y.find((Lr => Lr === rr.get(jr)))) && void 0 !== tr ? tr : fr,
        withFeatures: Br.filter((rr => br.includes(rr) && !br.includes(`-${rr}`))),
        withoutFeatures: Br.filter((rr => br.includes(`-${rr}`))),
        searchQuery: (null === (sr = rr.get(cr)) || void 0 === sr ? void 0 : sr.slice(0, pr.K)) || null,
        pageNumber: (0, Kr.f)(rr.get(Kr.b)),
        banned: "only" === kr ? "with" : "include" === kr ? null : "without"
      }
    }

    function Er(rr, Lr) {
      var tr;
      const pr = nr(Lr);
      (0, Kr.j)(rr, xr, "explore" === Lr.section ? null : Lr.section), (0, Kr.j)(rr, jr, Lr.sort === fr ? null : Lr.sort), (0, Kr.j)(rr, gr, pr === ur ? null : pr), (0, Kr.j)(rr, cr, Lr.searchQuery), (0, Kr.j)(rr, lr, null !== (tr = vr(Lr.banned)) && void 0 !== tr ? tr : null), (0, Kr.m)(rr, Lr.pageNumber)
    }

    function Yr(rr) {
      const Lr = new URLSearchParams;
      return Er(Lr, {
        section: "explore",
        sort: fr,
        withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Cr}?${Lr.toString()}`
    }

    function Fr(rr) {
      return nr(rr) === ur
    }

    function ir(rr) {
      return null !== rr.searchQuery || "with" === rr.banned || nr(rr) !== ur
    }

    function nr(rr) {
      return Br.flatMap((Lr => {
        const tr = er(rr, Lr);
        return "with" === tr ? [Lr] : "without" === tr ? [`-${Lr}`] : []
      })).join(",")
    }
    const Dr = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Tr = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Jr(rr) {
      return Math.round(100 * Math.max(0, 1 - 1 / rr))
    }

    function Wr(rr, Lr, tr, sr) {
      const Kr = [];
      rr.isBanned && Kr.push({
        tone: "warning",
        text: sr("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Cr
      } = rr;
      if (null === rr.brokenError || Cr && !Cr.error || Kr.push({
          tone: "warning",
          text: sr("shaderPackListing:ownerBroken"),
          detail: rr.brokenError
        }), null !== Cr && void 0 !== Cr && Cr.error) Kr.push({
        tone: "warning",
        text: sr(Lr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pr.m)(Cr.error) ? null : Cr.error
      });
      else if (Cr) {
        const rr = null === Cr.renderNotBefore ? 0 : Cr.renderNotBefore - tr,
          pr = String(Math.ceil(rr / 6e4)),
          br = sr(Lr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pr
          });
        Kr.push({
          tone: "info",
          text: br,
          detail: null
        })
      }
      return rr.listed || Kr.push({
        tone: "info",
        text: sr("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Kr
    }

    function Pr(rr) {
      return Math.max(1, Math.round(rr / 1024))
    }

    function or(rr, Lr, tr) {
      return rr instanceof sr.d && rr.errorMessageForUser ? rr.errorMessageForUser : Lr(tr)
    }
  },
  7860: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(50);

    function Kr(rr, Lr) {
      var tr;
      const [Kr, Cr] = (0, pr.useState)(null !== (tr = sr.h.getItem(rr)) && void 0 !== tr ? tr : Lr);
      return [Kr, Lr => {
        sr.h.setItem(rr, Lr), Cr(Lr)
      }]
    }
  },
  7848: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => Cr,
      F: () => pr,
      J: () => yr,
      K: () => Rr,
      O: () => xr,
      R: () => Nr,
      V: () => Sr,
      c: () => Br,
      e: () => er,
      i: () => ar,
      k: () => qr,
      m: () => wr,
      o: () => gr,
      q: () => kr,
      u: () => sr,
      v: () => jr,
      y: () => Kr,
      z: () => br
    });
    const pr = ["forest", "desert", "water", "night", "cave"];
    const sr = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Kr = ["popular", "updated", "newest"],
      Cr = 3,
      br = 32,
      kr = 300;

    function Sr(rr, Lr) {
      return rr.slice(0, Lr).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Rr = 64,
      Nr = 512,
      yr = 18e5;

    function qr(rr) {
      const Lr = rr,
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.files;
      return "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.apiVersion) && "string" === typeof Lr.name && (null === Lr.author || "string" === typeof Lr.author) && (void 0 === Lr.keepCircleShadows || "boolean" === typeof Lr.keepCircleShadows) && "object" === typeof tr && null !== tr && Object.values(tr).every((rr => "string" === typeof rr))
    }
    const Br = "Bloxdhub",
      ar = "https://bloxdhub.com/shaders";

    function er(rr) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
    }
    const Zr = "Screenshot generation failed.",
      vr = "Its screenshots couldn't be generated:";

    function wr(rr) {
      var Lr;
      return rr === Zr || null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.startsWith(vr)) && void 0 !== Lr && Lr
    }

    function xr(rr, Lr) {
      return `shaderPacks/${rr}/${Lr}.json`
    }

    function jr(rr, Lr, tr, pr) {
      return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
    }

    function gr(rr, Lr, tr, pr) {
      return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);