export const id = 127;
export const ids = [127];
export const modules = {
  6271: (rr, Lr, tr) => {
    function pr(rr) {
      return pr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, pr(rr)
    }
    Object.defineProperty(Lr, "__esModule", {
      value: !0
    }), Lr.default = void 0;
    var sr = Nr(tr(1218)),
      Kr = function(rr, Lr) {
        if (!Lr && rr && rr.__esModule) return rr;
        if (null === rr || "object" !== pr(rr) && "function" !== typeof rr) return {
          default: rr
        };
        var tr = Rr(Lr);
        if (tr && tr.has(rr)) return tr.get(rr);
        var sr = {},
          Kr = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Cr in rr)
          if ("default" !== Cr && Object.prototype.hasOwnProperty.call(rr, Cr)) {
            var br = Kr ? Object.getOwnPropertyDescriptor(rr, Cr) : null;
            br && (br.get || br.set) ? Object.defineProperty(sr, Cr, br) : sr[Cr] = rr[Cr]
          } sr.default = rr, tr && tr.set(rr, sr);
        return sr
      }(tr(72)),
      Cr = Nr(tr(6228)),
      br = Nr(tr(6278)),
      kr = tr(6285),
      Sr = tr(1423);

    function Rr(rr) {
      if ("function" !== typeof WeakMap) return null;
      var Lr = new WeakMap,
        tr = new WeakMap;
      return (Rr = function(rr) {
        return rr ? tr : Lr
      })(rr)
    }

    function Nr(rr) {
      return rr && rr.__esModule ? rr : {
        default: rr
      }
    }

    function yr(rr, Lr) {
      var tr = "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
      if (!tr) {
        if (Array.isArray(rr) || (tr = function(rr, Lr) {
            if (!rr) return;
            if ("string" === typeof rr) return qr(rr, Lr);
            var tr = Object.prototype.toString.call(rr).slice(8, -1);
            "Object" === tr && rr.constructor && (tr = rr.constructor.name);
            if ("Map" === tr || "Set" === tr) return Array.from(rr);
            if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return qr(rr, Lr)
          }(rr)) || Lr && rr && "number" === typeof rr.length) {
          tr && (rr = tr);
          var pr = 0,
            sr = function() {};
          return {
            s: sr,
            n: function() {
              return pr >= rr.length ? {
                done: !0
              } : {
                done: !1,
                value: rr[pr++]
              }
            },
            e: function(rr) {
              throw rr
            },
            f: sr
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Kr, Cr = !0,
        br = !1;
      return {
        s: function() {
          tr = tr.call(rr)
        },
        n: function() {
          var rr = tr.next();
          return Cr = rr.done, rr
        },
        e: function(rr) {
          br = !0, Kr = rr
        },
        f: function() {
          try {
            Cr || null == tr.return || tr.return()
          } finally {
            if (br) throw Kr
          }
        }
      }
    }

    function qr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function Br(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, pr.key, pr)
      }
    }

    function ar(rr, Lr) {
      return ar = Object.setPrototypeOf || function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, ar(rr, Lr)
    }

    function er(rr) {
      var Lr = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (rr) {
          return !1
        }
      }();
      return function() {
        var tr, sr = vr(rr);
        if (Lr) {
          var Kr = vr(this).constructor;
          tr = Reflect.construct(sr, arguments, Kr)
        } else tr = sr.apply(this, arguments);
        return function(rr, Lr) {
          if (Lr && ("object" === pr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return Zr(rr)
        }(this, tr)
      }
    }

    function Zr(rr) {
      if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return rr
    }

    function vr(rr) {
      return vr = Object.setPrototypeOf ? Object.getPrototypeOf : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, vr(rr)
    }

    function wr(rr, Lr, tr) {
      return Lr in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var xr = {
        orientation: {
          horizontal: {
            dimension: "width",
            direction: "left",
            reverseDirection: "right",
            coordinate: "x"
          },
          vertical: {
            dimension: "height",
            direction: "top",
            reverseDirection: "bottom",
            coordinate: "y"
          }
        }
      },
      jr = function(rr) {
        ! function(rr, Lr) {
          if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(rr, "prototype", {
            value: Object.create(Lr && Lr.prototype, {
              constructor: {
                value: rr,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Lr && ar(rr, Lr)
        }(Cr, rr);
        var Lr, tr, pr, Kr = er(Cr);

        function Cr(rr, Lr) {
          var tr;
          return function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, Cr), wr(Zr(tr = Kr.call(this, rr, Lr)), "handleFormat", (function(rr) {
            var Lr = tr.props.format;
            return Lr ? Lr(rr) : rr
          })), wr(Zr(tr), "handleUpdate", (function() {
            if (tr.slider) {
              var rr = tr.props.orientation,
                Lr = (0, kr.capitalize)(xr.orientation[rr].dimension),
                pr = tr.slider["offset".concat(Lr)],
                sr = tr.handle["offset".concat(Lr)];
              tr.setState({
                limit: pr - sr,
                grab: sr / 2
              })
            }
          })), wr(Zr(tr), "handleStart", (function(rr) {
            var Lr = tr.props.onChangeStart;
            document.addEventListener("mousemove", tr.handleDrag), document.addEventListener("mouseup", tr.handleEnd), tr.setState({
              active: !0
            }, (function() {
              Lr && Lr(rr)
            }))
          })), wr(Zr(tr), "handleDrag", (function(rr) {
            rr.stopPropagation();
            var Lr = tr.props.onChange,
              pr = rr.target,
              sr = pr.className,
              Kr = pr.classList,
              Cr = pr.dataset;
            if (Lr && "rangeslider__labels" !== sr) {
              var br = tr.position(rr);
              Kr && Kr.contains("rangeslider__label-item") && Cr.value && (br = parseFloat(Cr.value)), Lr && Lr(br, rr)
            }
          })), wr(Zr(tr), "handleEnd", (function(rr) {
            var Lr = tr.props.onChangeComplete;
            tr.setState({
              active: !1
            }, (function() {
              Lr && Lr(rr)
            })), document.removeEventListener("mousemove", tr.handleDrag), document.removeEventListener("mouseup", tr.handleEnd)
          })), wr(Zr(tr), "handleKeyDown", (function(rr) {
            rr.preventDefault();
            var Lr, pr = rr.keyCode,
              sr = tr.props,
              Kr = sr.value,
              Cr = sr.min,
              br = sr.max,
              kr = sr.step,
              Sr = sr.onChange;
            switch (pr) {
              case 38:
              case 39:
                Lr = Kr + kr > br ? br : Kr + kr, Sr && Sr(Lr, rr);
                break;
              case 37:
              case 40:
                Lr = Kr - kr < Cr ? Cr : Kr - kr, Sr && Sr(Lr, rr)
            }
          })), wr(Zr(tr), "getPositionFromValue", (function(rr) {
            var Lr = tr.state.limit,
              pr = tr.props,
              sr = pr.min,
              Kr = (rr - sr) / (pr.max - sr);
            return Math.round(Kr * Lr)
          })), wr(Zr(tr), "getValueFromPosition", (function(rr) {
            var Lr = tr.state.limit,
              pr = tr.props,
              sr = pr.orientation,
              Kr = pr.min,
              Cr = pr.max,
              br = pr.step,
              Sr = (0, kr.clamp)(rr, 0, Lr) / (Lr || 1),
              Rr = br * Math.round(Sr * (Cr - Kr) / br),
              Nr = "horizontal" === sr ? Rr + Kr : Cr - Rr;
            return (0, kr.clamp)(Nr, Kr, Cr)
          })), wr(Zr(tr), "position", (function(rr) {
            var Lr = tr.state.grab,
              pr = tr.props,
              sr = pr.orientation,
              Kr = pr.reverse,
              Cr = tr.slider,
              br = xr.orientation[sr].coordinate,
              Sr = Kr ? xr.orientation[sr].reverseDirection : xr.orientation[sr].direction,
              Rr = "client".concat((0, kr.capitalize)(br)),
              Nr = rr.touches ? rr.touches[0][Rr] : rr[Rr],
              yr = Cr.getBoundingClientRect()[Sr],
              qr = Kr ? yr - Nr - Lr : Nr - yr - Lr;
            return tr.getValueFromPosition(qr)
          })), wr(Zr(tr), "coordinates", (function(rr) {
            var Lr = tr.state,
              pr = Lr.limit,
              sr = Lr.grab,
              Kr = tr.props.orientation,
              Cr = tr.getValueFromPosition(rr),
              br = tr.getPositionFromValue(Cr),
              kr = "horizontal" === Kr ? br + sr : br;
            return {
              fill: "horizontal" === Kr ? kr : pr - kr,
              handle: kr,
              label: kr
            }
          })), wr(Zr(tr), "renderLabels", (function(rr) {
            return (0, Sr.jsx)("ul", {
              ref: function(rr) {
                tr.labels = rr
              },
              className: (0, sr.default)("rangeslider__labels"),
              children: rr
            })
          })), tr.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, tr
        }
        return Lr = Cr, (tr = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new br.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var rr = this,
              Lr = this.props,
              tr = Lr.value,
              pr = Lr.orientation,
              Kr = Lr.className,
              Cr = Lr.tooltip,
              br = Lr.reverse,
              kr = Lr.labels,
              Rr = Lr.min,
              Nr = Lr.max,
              qr = Lr.handleLabel,
              Br = this.state.active,
              ar = xr.orientation[pr].dimension,
              er = br ? xr.orientation[pr].reverseDirection : xr.orientation[pr].direction,
              Zr = this.getPositionFromValue(tr),
              vr = this.coordinates(Zr),
              jr = wr({}, ar, "".concat(vr.fill, "px")),
              gr = wr({}, er, "".concat(vr.handle, "px")),
              cr = Cr && Br,
              lr = [],
              fr = Object.keys(kr);
            if (fr.length > 0) {
              var ur, Hr = yr(fr = fr.sort((function(rr, Lr) {
                return br ? rr - Lr : Lr - rr
              })));
              try {
                for (Hr.s(); !(ur = Hr.n()).done;) {
                  var Er = ur.value,
                    Yr = this.getPositionFromValue(Er),
                    Fr = this.coordinates(Yr),
                    ir = wr({}, er, "".concat(Fr.label, "px"));
                  lr.push((0, Sr.jsx)("li", {
                    className: (0, sr.default)("rangeslider__label-item"),
                    "data-value": Er,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: ir,
                    children: this.props.labels[Er]
                  }, Er))
                }
              } catch (nr) {
                Hr.e(nr)
              } finally {
                Hr.f()
              }
            }
            return (0, Sr.jsxs)("div", {
              ref: function(Lr) {
                rr.slider = Lr
              },
              className: (0, sr.default)("rangeslider", "rangeslider-".concat(pr), {
                "rangeslider-reverse": br
              }, Kr),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Rr,
              "aria-valuemax": Nr,
              "aria-valuenow": tr,
              "aria-orientation": pr,
              children: [(0, Sr.jsx)("div", {
                className: "rangeslider__fill",
                style: jr
              }), (0, Sr.jsxs)("div", {
                ref: function(Lr) {
                  rr.handle = Lr
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: gr,
                tabIndex: 0,
                children: [cr && (0, Sr.jsx)("div", {
                  ref: function(Lr) {
                    rr.tooltip = Lr
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Sr.jsx)("span", {
                    children: this.handleFormat(tr)
                  })
                }), (0, Sr.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: qr
                })]
              }), kr && this.renderLabels(lr)]
            })
          }
        }]) && Br(Lr.prototype, tr), pr && Br(Lr, pr), Object.defineProperty(Lr, "prototype", {
          writable: !1
        }), Cr
      }(Kr.Component);
    wr(jr, "propTypes", {
      min: Cr.default.number,
      max: Cr.default.number,
      step: Cr.default.number,
      value: Cr.default.number,
      orientation: Cr.default.string,
      tooltip: Cr.default.bool,
      reverse: Cr.default.bool,
      labels: Cr.default.object,
      handleLabel: Cr.default.string,
      format: Cr.default.func,
      onChangeStart: Cr.default.func,
      onChange: Cr.default.func,
      onChangeComplete: Cr.default.func
    }), wr(jr, "defaultProps", {
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      orientation: "horizontal",
      tooltip: !0,
      reverse: !1,
      labels: {},
      handleLabel: ""
    });
    var gr = jr;
    Lr.default = gr
  },
  6266: (rr, Lr, tr) => {
    var pr;
    Lr.b = void 0;
    var sr = ((pr = tr(6271)) && pr.__esModule ? pr : {
      default: pr
    }).default;
    Lr.b = sr
  },
  6285: (rr, Lr) => {
    Object.defineProperty(Lr, "__esModule", {
      value: !0
    }), Lr.capitalize = function(rr) {
      return rr.charAt(0).toUpperCase() + rr.substr(1)
    }, Lr.clamp = function(rr, Lr, tr) {
      return Math.min(Math.max(rr, Lr), tr)
    }
  },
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
  6278: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => lr
    });
    var pr = function() {
        if ("undefined" !== typeof Map) return Map;

        function rr(rr, Lr) {
          var tr = -1;
          return rr.some((function(rr, pr) {
            return rr[0] === Lr && (tr = pr, !0)
          })), tr
        }
        return function() {
          function Lr() {
            this.__entries__ = []
          }
          return Object.defineProperty(Lr.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Lr.prototype.get = function(Lr) {
            var tr = rr(this.__entries__, Lr),
              pr = this.__entries__[tr];
            return pr && pr[1]
          }, Lr.prototype.set = function(Lr, tr) {
            var pr = rr(this.__entries__, Lr);
            ~pr ? this.__entries__[pr][1] = tr : this.__entries__.push([Lr, tr])
          }, Lr.prototype.delete = function(Lr) {
            var tr = this.__entries__,
              pr = rr(tr, Lr);
            ~pr && tr.splice(pr, 1)
          }, Lr.prototype.has = function(Lr) {
            return !!~rr(this.__entries__, Lr)
          }, Lr.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Lr.prototype.forEach = function(rr, Lr) {
            void 0 === Lr && (Lr = null);
            for (var tr = 0, pr = this.__entries__; tr < pr.length; tr++) {
              var sr = pr[tr];
              rr.call(Lr, sr[1], sr[0])
            }
          }, Lr
        }()
      }(),
      sr = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Kr = "undefined" !== typeof tr.g && tr.g.Math === Math ? tr.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Cr = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Kr) : function(rr) {
        return setTimeout((function() {
          return rr(Date.now())
        }), 1e3 / 60)
      };
    var br = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      kr = "undefined" !== typeof MutationObserver,
      Sr = function() {
        function rr() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(rr, Lr) {
            var tr = !1,
              pr = !1,
              sr = 0;

            function Kr() {
              tr && (tr = !1, rr()), pr && kr()
            }

            function br() {
              Cr(Kr)
            }

            function kr() {
              var rr = Date.now();
              if (tr) {
                if (rr - sr < 2) return;
                pr = !0
              } else tr = !0, pr = !1, setTimeout(br, Lr);
              sr = rr
            }
            return kr
          }(this.refresh.bind(this), 20)
        }
        return rr.prototype.addObserver = function(rr) {
          ~this.observers_.indexOf(rr) || this.observers_.push(rr), this.connected_ || this.connect_()
        }, rr.prototype.removeObserver = function(rr) {
          var Lr = this.observers_,
            tr = Lr.indexOf(rr);
          ~tr && Lr.splice(tr, 1), !Lr.length && this.connected_ && this.disconnect_()
        }, rr.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, rr.prototype.updateObservers_ = function() {
          var rr = this.observers_.filter((function(rr) {
            return rr.gatherActive(), rr.hasActive()
          }));
          return rr.forEach((function(rr) {
            return rr.broadcastActive()
          })), rr.length > 0
        }, rr.prototype.connect_ = function() {
          sr && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), kr ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, rr.prototype.disconnect_ = function() {
          sr && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, rr.prototype.onTransitionEnd_ = function(rr) {
          var Lr = rr.propertyName,
            tr = void 0 === Lr ? "" : Lr;
          br.some((function(rr) {
            return !!~tr.indexOf(rr)
          })) && this.refresh()
        }, rr.getInstance = function() {
          return this.instance_ || (this.instance_ = new rr), this.instance_
        }, rr.instance_ = null, rr
      }(),
      Rr = function(rr, Lr) {
        for (var tr = 0, pr = Object.keys(Lr); tr < pr.length; tr++) {
          var sr = pr[tr];
          Object.defineProperty(rr, sr, {
            value: Lr[sr],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return rr
      },
      Nr = function(rr) {
        return rr && rr.ownerDocument && rr.ownerDocument.defaultView || Kr
      },
      yr = vr(0, 0, 0, 0);

    function qr(rr) {
      return parseFloat(rr) || 0
    }

    function Br(rr) {
      for (var Lr = [], tr = 1; tr < arguments.length; tr++) Lr[tr - 1] = arguments[tr];
      return Lr.reduce((function(Lr, tr) {
        return Lr + qr(rr["border-" + tr + "-width"])
      }), 0)
    }

    function ar(rr) {
      var Lr = rr.clientWidth,
        tr = rr.clientHeight;
      if (!Lr && !tr) return yr;
      var pr = Nr(rr).getComputedStyle(rr),
        sr = function(rr) {
          for (var Lr = {}, tr = 0, pr = ["top", "right", "bottom", "left"]; tr < pr.length; tr++) {
            var sr = pr[tr],
              Kr = rr["padding-" + sr];
            Lr[sr] = qr(Kr)
          }
          return Lr
        }(pr),
        Kr = sr.left + sr.right,
        Cr = sr.top + sr.bottom,
        br = qr(pr.width),
        kr = qr(pr.height);
      if ("border-box" === pr.boxSizing && (Math.round(br + Kr) !== Lr && (br -= Br(pr, "left", "right") + Kr), Math.round(kr + Cr) !== tr && (kr -= Br(pr, "top", "bottom") + Cr)), ! function(rr) {
          return rr === Nr(rr).document.documentElement
        }(rr)) {
        var Sr = Math.round(br + Kr) - Lr,
          Rr = Math.round(kr + Cr) - tr;
        1 !== Math.abs(Sr) && (br -= Sr), 1 !== Math.abs(Rr) && (kr -= Rr)
      }
      return vr(sr.left, sr.top, br, kr)
    }
    var er = "undefined" !== typeof SVGGraphicsElement ? function(rr) {
      return rr instanceof Nr(rr).SVGGraphicsElement
    } : function(rr) {
      return rr instanceof Nr(rr).SVGElement && "function" === typeof rr.getBBox
    };

    function Zr(rr) {
      return sr ? er(rr) ? function(rr) {
        var Lr = rr.getBBox();
        return vr(0, 0, Lr.width, Lr.height)
      }(rr) : ar(rr) : yr
    }

    function vr(rr, Lr, tr, pr) {
      return {
        x: rr,
        y: Lr,
        width: tr,
        height: pr
      }
    }
    var wr = function() {
        function rr(rr) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = vr(0, 0, 0, 0), this.target = rr
        }
        return rr.prototype.isActive = function() {
          var rr = Zr(this.target);
          return this.contentRect_ = rr, rr.width !== this.broadcastWidth || rr.height !== this.broadcastHeight
        }, rr.prototype.broadcastRect = function() {
          var rr = this.contentRect_;
          return this.broadcastWidth = rr.width, this.broadcastHeight = rr.height, rr
        }, rr
      }(),
      xr = function(rr, Lr) {
        var tr = function(rr) {
          var Lr = rr.x,
            tr = rr.y,
            pr = rr.width,
            sr = rr.height,
            Kr = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Cr = Object.create(Kr.prototype);
          return Rr(Cr, {
            x: Lr,
            y: tr,
            width: pr,
            height: sr,
            top: tr,
            right: Lr + pr,
            bottom: sr + tr,
            left: Lr
          }), Cr
        }(Lr);
        Rr(this, {
          target: rr,
          contentRect: tr
        })
      },
      jr = function() {
        function rr(rr, Lr, tr) {
          if (this.activeObservations_ = [], this.observations_ = new pr, "function" !== typeof rr) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = rr, this.controller_ = Lr, this.callbackCtx_ = tr
        }
        return rr.prototype.observe = function(rr) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(rr instanceof Nr(rr).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Lr = this.observations_;
            Lr.has(rr) || (Lr.set(rr, new wr(rr)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, rr.prototype.unobserve = function(rr) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(rr instanceof Nr(rr).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Lr = this.observations_;
            Lr.has(rr) && (Lr.delete(rr), Lr.size || this.controller_.removeObserver(this))
          }
        }, rr.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, rr.prototype.gatherActive = function() {
          var rr = this;
          this.clearActive(), this.observations_.forEach((function(Lr) {
            Lr.isActive() && rr.activeObservations_.push(Lr)
          }))
        }, rr.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var rr = this.callbackCtx_,
              Lr = this.activeObservations_.map((function(rr) {
                return new xr(rr.target, rr.broadcastRect())
              }));
            this.callback_.call(rr, Lr, rr), this.clearActive()
          }
        }, rr.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, rr.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, rr
      }(),
      gr = "undefined" !== typeof WeakMap ? new WeakMap : new pr,
      cr = function rr(Lr) {
        if (!(this instanceof rr)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var tr = Sr.getInstance(),
          pr = new jr(Lr, tr, this);
        gr.set(this, pr)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(rr) {
      cr.prototype[rr] = function() {
        var Lr;
        return (Lr = gr.get(this))[rr].apply(Lr, arguments)
      }
    }));
    const lr = "undefined" !== typeof Kr.ResizeObserver ? Kr.ResizeObserver : cr
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);