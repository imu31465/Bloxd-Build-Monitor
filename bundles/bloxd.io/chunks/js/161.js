export const id = 161;
export const ids = [161];
export const modules = {
  10180: (kk, Rk, jk) => {
    function rk(kk) {
      return rk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, rk(kk)
    }
    Object.defineProperty(Rk, "__esModule", {
      value: !0
    }), Rk.default = void 0;
    var Yk = Ak(jk(1383)),
      Qk = function(kk, Rk) {
        if (!Rk && kk && kk.__esModule) return kk;
        if (null === kk || "object" !== rk(kk) && "function" !== typeof kk) return {
          default: kk
        };
        var jk = Uk(Rk);
        if (jk && jk.has(kk)) return jk.get(kk);
        var Yk = {},
          Qk = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var wk in kk)
          if ("default" !== wk && Object.prototype.hasOwnProperty.call(kk, wk)) {
            var Tk = Qk ? Object.getOwnPropertyDescriptor(kk, wk) : null;
            Tk && (Tk.get || Tk.set) ? Object.defineProperty(Yk, wk, Tk) : Yk[wk] = kk[wk]
          } Yk.default = kk, jk && jk.set(kk, Yk);
        return Yk
      }(jk(76)),
      wk = Ak(jk(7994)),
      Tk = Ak(jk(10183)),
      ck = jk(10188),
      yk = jk(1413);

    function Uk(kk) {
      if ("function" !== typeof WeakMap) return null;
      var Rk = new WeakMap,
        jk = new WeakMap;
      return (Uk = function(kk) {
        return kk ? jk : Rk
      })(kk)
    }

    function Ak(kk) {
      return kk && kk.__esModule ? kk : {
        default: kk
      }
    }

    function Ck(kk, Rk) {
      var jk = "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
      if (!jk) {
        if (Array.isArray(kk) || (jk = function(kk, Rk) {
            if (!kk) return;
            if ("string" === typeof kk) return Ek(kk, Rk);
            var jk = Object.prototype.toString.call(kk).slice(8, -1);
            "Object" === jk && kk.constructor && (jk = kk.constructor.name);
            if ("Map" === jk || "Set" === jk) return Array.from(kk);
            if ("Arguments" === jk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(jk)) return Ek(kk, Rk)
          }(kk)) || Rk && kk && "number" === typeof kk.length) {
          jk && (kk = jk);
          var rk = 0,
            Yk = function() {};
          return {
            s: Yk,
            n: function() {
              return rk >= kk.length ? {
                done: !0
              } : {
                done: !1,
                value: kk[rk++]
              }
            },
            e: function(kk) {
              throw kk
            },
            f: Yk
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var Qk, wk = !0,
        Tk = !1;
      return {
        s: function() {
          jk = jk.call(kk)
        },
        n: function() {
          var kk = jk.next();
          return wk = kk.done, kk
        },
        e: function(kk) {
          Tk = !0, Qk = kk
        },
        f: function() {
          try {
            wk || null == jk.return || jk.return()
          } finally {
            if (Tk) throw Qk
          }
        }
      }
    }

    function Ek(kk, Rk) {
      (null == Rk || Rk > kk.length) && (Rk = kk.length);
      for (var jk = 0, rk = new Array(Rk); jk < Rk; jk++) rk[jk] = kk[jk];
      return rk
    }

    function Gk(kk, Rk) {
      for (var jk = 0; jk < Rk.length; jk++) {
        var rk = Rk[jk];
        rk.enumerable = rk.enumerable || !1, rk.configurable = !0, "value" in rk && (rk.writable = !0), Object.defineProperty(kk, rk.key, rk)
      }
    }

    function Lk(kk, Rk) {
      return Lk = Object.setPrototypeOf || function(kk, Rk) {
        return kk.__proto__ = Rk, kk
      }, Lk(kk, Rk)
    }

    function Dk(kk) {
      var Rk = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (kk) {
          return !1
        }
      }();
      return function() {
        var jk, Yk = Bk(kk);
        if (Rk) {
          var Qk = Bk(this).constructor;
          jk = Reflect.construct(Yk, arguments, Qk)
        } else jk = Yk.apply(this, arguments);
        return function(kk, Rk) {
          if (Rk && ("object" === rk(Rk) || "function" === typeof Rk)) return Rk;
          if (void 0 !== Rk) throw new TypeError("Derived constructors may only return object or undefined");
          return bk(kk)
        }(this, jk)
      }
    }

    function bk(kk) {
      if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return kk
    }

    function Bk(kk) {
      return Bk = Object.setPrototypeOf ? Object.getPrototypeOf : function(kk) {
        return kk.__proto__ || Object.getPrototypeOf(kk)
      }, Bk(kk)
    }

    function Ik(kk, Rk, jk) {
      return Rk in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }
    var dk = {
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
      lk = function(kk) {
        ! function(kk, Rk) {
          if ("function" !== typeof Rk && null !== Rk) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(kk, "prototype", {
            value: Object.create(Rk && Rk.prototype, {
              constructor: {
                value: kk,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Rk && Lk(kk, Rk)
        }(wk, kk);
        var Rk, jk, rk, Qk = Dk(wk);

        function wk(kk, Rk) {
          var jk;
          return function(kk, Rk) {
            if (!(kk instanceof Rk)) throw new TypeError("Cannot call a class as a function")
          }(this, wk), Ik(bk(jk = Qk.call(this, kk, Rk)), "handleFormat", (function(kk) {
            var Rk = jk.props.format;
            return Rk ? Rk(kk) : kk
          })), Ik(bk(jk), "handleUpdate", (function() {
            if (jk.slider) {
              var kk = jk.props.orientation,
                Rk = (0, ck.capitalize)(dk.orientation[kk].dimension),
                rk = jk.slider["offset".concat(Rk)],
                Yk = jk.handle["offset".concat(Rk)];
              jk.setState({
                limit: rk - Yk,
                grab: Yk / 2
              })
            }
          })), Ik(bk(jk), "handleStart", (function(kk) {
            var Rk = jk.props.onChangeStart;
            document.addEventListener("mousemove", jk.handleDrag), document.addEventListener("mouseup", jk.handleEnd), jk.setState({
              active: !0
            }, (function() {
              Rk && Rk(kk)
            }))
          })), Ik(bk(jk), "handleDrag", (function(kk) {
            kk.stopPropagation();
            var Rk = jk.props.onChange,
              rk = kk.target,
              Yk = rk.className,
              Qk = rk.classList,
              wk = rk.dataset;
            if (Rk && "rangeslider__labels" !== Yk) {
              var Tk = jk.position(kk);
              Qk && Qk.contains("rangeslider__label-item") && wk.value && (Tk = parseFloat(wk.value)), Rk && Rk(Tk, kk)
            }
          })), Ik(bk(jk), "handleEnd", (function(kk) {
            var Rk = jk.props.onChangeComplete;
            jk.setState({
              active: !1
            }, (function() {
              Rk && Rk(kk)
            })), document.removeEventListener("mousemove", jk.handleDrag), document.removeEventListener("mouseup", jk.handleEnd)
          })), Ik(bk(jk), "handleKeyDown", (function(kk) {
            kk.preventDefault();
            var Rk, rk = kk.keyCode,
              Yk = jk.props,
              Qk = Yk.value,
              wk = Yk.min,
              Tk = Yk.max,
              ck = Yk.step,
              yk = Yk.onChange;
            switch (rk) {
              case 38:
              case 39:
                Rk = Qk + ck > Tk ? Tk : Qk + ck, yk && yk(Rk, kk);
                break;
              case 37:
              case 40:
                Rk = Qk - ck < wk ? wk : Qk - ck, yk && yk(Rk, kk)
            }
          })), Ik(bk(jk), "getPositionFromValue", (function(kk) {
            var Rk = jk.state.limit,
              rk = jk.props,
              Yk = rk.min,
              Qk = (kk - Yk) / (rk.max - Yk);
            return Math.round(Qk * Rk)
          })), Ik(bk(jk), "getValueFromPosition", (function(kk) {
            var Rk = jk.state.limit,
              rk = jk.props,
              Yk = rk.orientation,
              Qk = rk.min,
              wk = rk.max,
              Tk = rk.step,
              yk = (0, ck.clamp)(kk, 0, Rk) / (Rk || 1),
              Uk = Tk * Math.round(yk * (wk - Qk) / Tk),
              Ak = "horizontal" === Yk ? Uk + Qk : wk - Uk;
            return (0, ck.clamp)(Ak, Qk, wk)
          })), Ik(bk(jk), "position", (function(kk) {
            var Rk = jk.state.grab,
              rk = jk.props,
              Yk = rk.orientation,
              Qk = rk.reverse,
              wk = jk.slider,
              Tk = dk.orientation[Yk].coordinate,
              yk = Qk ? dk.orientation[Yk].reverseDirection : dk.orientation[Yk].direction,
              Uk = "client".concat((0, ck.capitalize)(Tk)),
              Ak = kk.touches ? kk.touches[0][Uk] : kk[Uk],
              Ck = wk.getBoundingClientRect()[yk],
              Ek = Qk ? Ck - Ak - Rk : Ak - Ck - Rk;
            return jk.getValueFromPosition(Ek)
          })), Ik(bk(jk), "coordinates", (function(kk) {
            var Rk = jk.state,
              rk = Rk.limit,
              Yk = Rk.grab,
              Qk = jk.props.orientation,
              wk = jk.getValueFromPosition(kk),
              Tk = jk.getPositionFromValue(wk),
              ck = "horizontal" === Qk ? Tk + Yk : Tk;
            return {
              fill: "horizontal" === Qk ? ck : rk - ck,
              handle: ck,
              label: ck
            }
          })), Ik(bk(jk), "renderLabels", (function(kk) {
            return (0, yk.jsx)("ul", {
              ref: function(kk) {
                jk.labels = kk
              },
              className: (0, Yk.default)("rangeslider__labels"),
              children: kk
            })
          })), jk.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, jk
        }
        return Rk = wk, (jk = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new Tk.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var kk = this,
              Rk = this.props,
              jk = Rk.value,
              rk = Rk.orientation,
              Qk = Rk.className,
              wk = Rk.tooltip,
              Tk = Rk.reverse,
              ck = Rk.labels,
              Uk = Rk.min,
              Ak = Rk.max,
              Ek = Rk.handleLabel,
              Gk = this.state.active,
              Lk = dk.orientation[rk].dimension,
              Dk = Tk ? dk.orientation[rk].reverseDirection : dk.orientation[rk].direction,
              bk = this.getPositionFromValue(jk),
              Bk = this.coordinates(bk),
              lk = Ik({}, Lk, "".concat(Bk.fill, "px")),
              Sk = Ik({}, Dk, "".concat(Bk.handle, "px")),
              qk = wk && Gk,
              nk = [],
              Kk = Object.keys(ck);
            if (Kk.length > 0) {
              var ak, pk = Ck(Kk = Kk.sort((function(kk, Rk) {
                return Tk ? kk - Rk : Rk - kk
              })));
              try {
                for (pk.s(); !(ak = pk.n()).done;) {
                  var zk = ak.value,
                    Fk = this.getPositionFromValue(zk),
                    Hk = this.coordinates(Fk),
                    Zk = Ik({}, Dk, "".concat(Hk.label, "px"));
                  nk.push((0, yk.jsx)("li", {
                    className: (0, Yk.default)("rangeslider__label-item"),
                    "data-value": zk,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: Zk,
                    children: this.props.labels[zk]
                  }, zk))
                }
              } catch (tk) {
                pk.e(tk)
              } finally {
                pk.f()
              }
            }
            return (0, yk.jsxs)("div", {
              ref: function(Rk) {
                kk.slider = Rk
              },
              className: (0, Yk.default)("rangeslider", "rangeslider-".concat(rk), {
                "rangeslider-reverse": Tk
              }, Qk),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Uk,
              "aria-valuemax": Ak,
              "aria-valuenow": jk,
              "aria-orientation": rk,
              children: [(0, yk.jsx)("div", {
                className: "rangeslider__fill",
                style: lk
              }), (0, yk.jsxs)("div", {
                ref: function(Rk) {
                  kk.handle = Rk
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Sk,
                tabIndex: 0,
                children: [qk && (0, yk.jsx)("div", {
                  ref: function(Rk) {
                    kk.tooltip = Rk
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, yk.jsx)("span", {
                    children: this.handleFormat(jk)
                  })
                }), (0, yk.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Ek
                })]
              }), ck && this.renderLabels(nk)]
            })
          }
        }]) && Gk(Rk.prototype, jk), rk && Gk(Rk, rk), Object.defineProperty(Rk, "prototype", {
          writable: !1
        }), wk
      }(Qk.Component);
    Ik(lk, "propTypes", {
      min: wk.default.number,
      max: wk.default.number,
      step: wk.default.number,
      value: wk.default.number,
      orientation: wk.default.string,
      tooltip: wk.default.bool,
      reverse: wk.default.bool,
      labels: wk.default.object,
      handleLabel: wk.default.string,
      format: wk.default.func,
      onChangeStart: wk.default.func,
      onChange: wk.default.func,
      onChangeComplete: wk.default.func
    }), Ik(lk, "defaultProps", {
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
    var Sk = lk;
    Rk.default = Sk
  },
  10174: (kk, Rk, jk) => {
    var rk;
    Rk.b = void 0;
    var Yk = ((rk = jk(10180)) && rk.__esModule ? rk : {
      default: rk
    }).default;
    Rk.b = Yk
  },
  10188: (kk, Rk) => {
    Object.defineProperty(Rk, "__esModule", {
      value: !0
    }), Rk.capitalize = function(kk) {
      return kk.charAt(0).toUpperCase() + kk.substr(1)
    }, Rk.clamp = function(kk, Rk, jk) {
      return Math.min(Math.max(kk, Rk), jk)
    }
  },
  8001: (kk, Rk, jk) => {
    var rk = jk(8010);

    function Yk() {}

    function Qk() {}
    Qk.resetWarningCache = Yk, kk.exports = function() {
      function kk(kk, Rk, jk, Yk, Qk, wk) {
        if (wk !== rk) {
          var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Tk.name = "Invariant Violation", Tk
        }
      }

      function Rk() {
        return kk
      }
      kk.isRequired = kk;
      var jk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: Rk,
        element: kk,
        elementType: kk,
        instanceOf: Rk,
        node: kk,
        objectOf: Rk,
        oneOf: Rk,
        oneOfType: Rk,
        shape: Rk,
        exact: Rk,
        checkPropTypes: Qk,
        resetWarningCache: Yk
      };
      return jk.PropTypes = jk, jk
    }
  },
  7994: (kk, Rk, jk) => {
    kk.exports = jk(8001)()
  },
  8010: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10183: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => nk
    });
    var rk = function() {
        if ("undefined" !== typeof Map) return Map;

        function kk(kk, Rk) {
          var jk = -1;
          return kk.some((function(kk, rk) {
            return kk[0] === Rk && (jk = rk, !0)
          })), jk
        }
        return function() {
          function Rk() {
            this.__entries__ = []
          }
          return Object.defineProperty(Rk.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Rk.prototype.get = function(Rk) {
            var jk = kk(this.__entries__, Rk),
              rk = this.__entries__[jk];
            return rk && rk[1]
          }, Rk.prototype.set = function(Rk, jk) {
            var rk = kk(this.__entries__, Rk);
            ~rk ? this.__entries__[rk][1] = jk : this.__entries__.push([Rk, jk])
          }, Rk.prototype.delete = function(Rk) {
            var jk = this.__entries__,
              rk = kk(jk, Rk);
            ~rk && jk.splice(rk, 1)
          }, Rk.prototype.has = function(Rk) {
            return !!~kk(this.__entries__, Rk)
          }, Rk.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Rk.prototype.forEach = function(kk, Rk) {
            void 0 === Rk && (Rk = null);
            for (var jk = 0, rk = this.__entries__; jk < rk.length; jk++) {
              var Yk = rk[jk];
              kk.call(Rk, Yk[1], Yk[0])
            }
          }, Rk
        }()
      }(),
      Yk = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      Qk = "undefined" !== typeof jk.g && jk.g.Math === Math ? jk.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      wk = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(Qk) : function(kk) {
        return setTimeout((function() {
          return kk(Date.now())
        }), 1e3 / 60)
      };
    var Tk = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      ck = "undefined" !== typeof MutationObserver,
      yk = function() {
        function kk() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(kk, Rk) {
            var jk = !1,
              rk = !1,
              Yk = 0;

            function Qk() {
              jk && (jk = !1, kk()), rk && ck()
            }

            function Tk() {
              wk(Qk)
            }

            function ck() {
              var kk = Date.now();
              if (jk) {
                if (kk - Yk < 2) return;
                rk = !0
              } else jk = !0, rk = !1, setTimeout(Tk, Rk);
              Yk = kk
            }
            return ck
          }(this.refresh.bind(this), 20)
        }
        return kk.prototype.addObserver = function(kk) {
          ~this.observers_.indexOf(kk) || this.observers_.push(kk), this.connected_ || this.connect_()
        }, kk.prototype.removeObserver = function(kk) {
          var Rk = this.observers_,
            jk = Rk.indexOf(kk);
          ~jk && Rk.splice(jk, 1), !Rk.length && this.connected_ && this.disconnect_()
        }, kk.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, kk.prototype.updateObservers_ = function() {
          var kk = this.observers_.filter((function(kk) {
            return kk.gatherActive(), kk.hasActive()
          }));
          return kk.forEach((function(kk) {
            return kk.broadcastActive()
          })), kk.length > 0
        }, kk.prototype.connect_ = function() {
          Yk && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), ck ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, kk.prototype.disconnect_ = function() {
          Yk && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, kk.prototype.onTransitionEnd_ = function(kk) {
          var Rk = kk.propertyName,
            jk = void 0 === Rk ? "" : Rk;
          Tk.some((function(kk) {
            return !!~jk.indexOf(kk)
          })) && this.refresh()
        }, kk.getInstance = function() {
          return this.instance_ || (this.instance_ = new kk), this.instance_
        }, kk.instance_ = null, kk
      }(),
      Uk = function(kk, Rk) {
        for (var jk = 0, rk = Object.keys(Rk); jk < rk.length; jk++) {
          var Yk = rk[jk];
          Object.defineProperty(kk, Yk, {
            value: Rk[Yk],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return kk
      },
      Ak = function(kk) {
        return kk && kk.ownerDocument && kk.ownerDocument.defaultView || Qk
      },
      Ck = Bk(0, 0, 0, 0);

    function Ek(kk) {
      return parseFloat(kk) || 0
    }

    function Gk(kk) {
      for (var Rk = [], jk = 1; jk < arguments.length; jk++) Rk[jk - 1] = arguments[jk];
      return Rk.reduce((function(Rk, jk) {
        return Rk + Ek(kk["border-" + jk + "-width"])
      }), 0)
    }

    function Lk(kk) {
      var Rk = kk.clientWidth,
        jk = kk.clientHeight;
      if (!Rk && !jk) return Ck;
      var rk = Ak(kk).getComputedStyle(kk),
        Yk = function(kk) {
          for (var Rk = {}, jk = 0, rk = ["top", "right", "bottom", "left"]; jk < rk.length; jk++) {
            var Yk = rk[jk],
              Qk = kk["padding-" + Yk];
            Rk[Yk] = Ek(Qk)
          }
          return Rk
        }(rk),
        Qk = Yk.left + Yk.right,
        wk = Yk.top + Yk.bottom,
        Tk = Ek(rk.width),
        ck = Ek(rk.height);
      if ("border-box" === rk.boxSizing && (Math.round(Tk + Qk) !== Rk && (Tk -= Gk(rk, "left", "right") + Qk), Math.round(ck + wk) !== jk && (ck -= Gk(rk, "top", "bottom") + wk)), ! function(kk) {
          return kk === Ak(kk).document.documentElement
        }(kk)) {
        var yk = Math.round(Tk + Qk) - Rk,
          Uk = Math.round(ck + wk) - jk;
        1 !== Math.abs(yk) && (Tk -= yk), 1 !== Math.abs(Uk) && (ck -= Uk)
      }
      return Bk(Yk.left, Yk.top, Tk, ck)
    }
    var Dk = "undefined" !== typeof SVGGraphicsElement ? function(kk) {
      return kk instanceof Ak(kk).SVGGraphicsElement
    } : function(kk) {
      return kk instanceof Ak(kk).SVGElement && "function" === typeof kk.getBBox
    };

    function bk(kk) {
      return Yk ? Dk(kk) ? function(kk) {
        var Rk = kk.getBBox();
        return Bk(0, 0, Rk.width, Rk.height)
      }(kk) : Lk(kk) : Ck
    }

    function Bk(kk, Rk, jk, rk) {
      return {
        x: kk,
        y: Rk,
        width: jk,
        height: rk
      }
    }
    var Ik = function() {
        function kk(kk) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Bk(0, 0, 0, 0), this.target = kk
        }
        return kk.prototype.isActive = function() {
          var kk = bk(this.target);
          return this.contentRect_ = kk, kk.width !== this.broadcastWidth || kk.height !== this.broadcastHeight
        }, kk.prototype.broadcastRect = function() {
          var kk = this.contentRect_;
          return this.broadcastWidth = kk.width, this.broadcastHeight = kk.height, kk
        }, kk
      }(),
      dk = function(kk, Rk) {
        var jk = function(kk) {
          var Rk = kk.x,
            jk = kk.y,
            rk = kk.width,
            Yk = kk.height,
            Qk = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            wk = Object.create(Qk.prototype);
          return Uk(wk, {
            x: Rk,
            y: jk,
            width: rk,
            height: Yk,
            top: jk,
            right: Rk + rk,
            bottom: Yk + jk,
            left: Rk
          }), wk
        }(Rk);
        Uk(this, {
          target: kk,
          contentRect: jk
        })
      },
      lk = function() {
        function kk(kk, Rk, jk) {
          if (this.activeObservations_ = [], this.observations_ = new rk, "function" !== typeof kk) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = kk, this.controller_ = Rk, this.callbackCtx_ = jk
        }
        return kk.prototype.observe = function(kk) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(kk instanceof Ak(kk).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Rk = this.observations_;
            Rk.has(kk) || (Rk.set(kk, new Ik(kk)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, kk.prototype.unobserve = function(kk) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(kk instanceof Ak(kk).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Rk = this.observations_;
            Rk.has(kk) && (Rk.delete(kk), Rk.size || this.controller_.removeObserver(this))
          }
        }, kk.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, kk.prototype.gatherActive = function() {
          var kk = this;
          this.clearActive(), this.observations_.forEach((function(Rk) {
            Rk.isActive() && kk.activeObservations_.push(Rk)
          }))
        }, kk.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var kk = this.callbackCtx_,
              Rk = this.activeObservations_.map((function(kk) {
                return new dk(kk.target, kk.broadcastRect())
              }));
            this.callback_.call(kk, Rk, kk), this.clearActive()
          }
        }, kk.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, kk.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, kk
      }(),
      Sk = "undefined" !== typeof WeakMap ? new WeakMap : new rk,
      qk = function kk(Rk) {
        if (!(this instanceof kk)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var jk = yk.getInstance(),
          rk = new lk(Rk, jk, this);
        Sk.set(this, rk)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(kk) {
      qk.prototype[kk] = function() {
        var Rk;
        return (Rk = Sk.get(this))[kk].apply(Rk, arguments)
      }
    }));
    const nk = "undefined" !== typeof Qk.ResizeObserver ? Qk.ResizeObserver : qk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);