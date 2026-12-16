export const id = 159;
export const ids = [159];
export const modules = {
  9703: (ww, Pw, Uw) => {
    function Fw(ww) {
      return Fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, Fw(ww)
    }
    Object.defineProperty(Pw, "__esModule", {
      value: !0
    }), Pw.default = void 0;
    var Dw = tw(Uw(1390)),
      uw = function(ww, Pw) {
        if (!Pw && ww && ww.__esModule) return ww;
        if (null === ww || "object" !== Fw(ww) && "function" !== typeof ww) return {
          default: ww
        };
        var Uw = Kw(Pw);
        if (Uw && Uw.has(ww)) return Uw.get(ww);
        var Dw = {},
          uw = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var jw in ww)
          if ("default" !== jw && Object.prototype.hasOwnProperty.call(ww, jw)) {
            var pw = uw ? Object.getOwnPropertyDescriptor(ww, jw) : null;
            pw && (pw.get || pw.set) ? Object.defineProperty(Dw, jw, pw) : Dw[jw] = ww[jw]
          } Dw.default = ww, Uw && Uw.set(ww, Dw);
        return Dw
      }(Uw(76)),
      jw = tw(Uw(7966)),
      pw = tw(Uw(9710)),
      ow = Uw(9714),
      Lw = Uw(1428);

    function Kw(ww) {
      if ("function" !== typeof WeakMap) return null;
      var Pw = new WeakMap,
        Uw = new WeakMap;
      return (Kw = function(ww) {
        return ww ? Uw : Pw
      })(ww)
    }

    function tw(ww) {
      return ww && ww.__esModule ? ww : {
        default: ww
      }
    }

    function ew(ww, Pw) {
      var Uw = "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
      if (!Uw) {
        if (Array.isArray(ww) || (Uw = function(ww, Pw) {
            if (!ww) return;
            if ("string" === typeof ww) return Qw(ww, Pw);
            var Uw = Object.prototype.toString.call(ww).slice(8, -1);
            "Object" === Uw && ww.constructor && (Uw = ww.constructor.name);
            if ("Map" === Uw || "Set" === Uw) return Array.from(ww);
            if ("Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw)) return Qw(ww, Pw)
          }(ww)) || Pw && ww && "number" === typeof ww.length) {
          Uw && (ww = Uw);
          var Fw = 0,
            Dw = function() {};
          return {
            s: Dw,
            n: function() {
              return Fw >= ww.length ? {
                done: !0
              } : {
                done: !1,
                value: ww[Fw++]
              }
            },
            e: function(ww) {
              throw ww
            },
            f: Dw
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var uw, jw = !0,
        pw = !1;
      return {
        s: function() {
          Uw = Uw.call(ww)
        },
        n: function() {
          var ww = Uw.next();
          return jw = ww.done, ww
        },
        e: function(ww) {
          pw = !0, uw = ww
        },
        f: function() {
          try {
            jw || null == Uw.return || Uw.return()
          } finally {
            if (pw) throw uw
          }
        }
      }
    }

    function Qw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function hw(ww, Pw) {
      for (var Uw = 0; Uw < Pw.length; Uw++) {
        var Fw = Pw[Uw];
        Fw.enumerable = Fw.enumerable || !1, Fw.configurable = !0, "value" in Fw && (Fw.writable = !0), Object.defineProperty(ww, Fw.key, Fw)
      }
    }

    function Ew(ww, Pw) {
      return Ew = Object.setPrototypeOf || function(ww, Pw) {
        return ww.__proto__ = Pw, ww
      }, Ew(ww, Pw)
    }

    function Zw(ww) {
      var Pw = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ww) {
          return !1
        }
      }();
      return function() {
        var Uw, Dw = Ww(ww);
        if (Pw) {
          var uw = Ww(this).constructor;
          Uw = Reflect.construct(Dw, arguments, uw)
        } else Uw = Dw.apply(this, arguments);
        return function(ww, Pw) {
          if (Pw && ("object" === Fw(Pw) || "function" === typeof Pw)) return Pw;
          if (void 0 !== Pw) throw new TypeError("Derived constructors may only return object or undefined");
          return gw(ww)
        }(this, Uw)
      }
    }

    function gw(ww) {
      if (void 0 === ww) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ww
    }

    function Ww(ww) {
      return Ww = Object.setPrototypeOf ? Object.getPrototypeOf : function(ww) {
        return ww.__proto__ || Object.getPrototypeOf(ww)
      }, Ww(ww)
    }

    function nw(ww, Pw, Uw) {
      return Pw in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }
    var sw = {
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
      aw = function(ww) {
        ! function(ww, Pw) {
          if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ww, "prototype", {
            value: Object.create(Pw && Pw.prototype, {
              constructor: {
                value: ww,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Pw && Ew(ww, Pw)
        }(jw, ww);
        var Pw, Uw, Fw, uw = Zw(jw);

        function jw(ww, Pw) {
          var Uw;
          return function(ww, Pw) {
            if (!(ww instanceof Pw)) throw new TypeError("Cannot call a class as a function")
          }(this, jw), nw(gw(Uw = uw.call(this, ww, Pw)), "handleFormat", (function(ww) {
            var Pw = Uw.props.format;
            return Pw ? Pw(ww) : ww
          })), nw(gw(Uw), "handleUpdate", (function() {
            if (Uw.slider) {
              var ww = Uw.props.orientation,
                Pw = (0, ow.capitalize)(sw.orientation[ww].dimension),
                Fw = Uw.slider["offset".concat(Pw)],
                Dw = Uw.handle["offset".concat(Pw)];
              Uw.setState({
                limit: Fw - Dw,
                grab: Dw / 2
              })
            }
          })), nw(gw(Uw), "handleStart", (function(ww) {
            var Pw = Uw.props.onChangeStart;
            document.addEventListener("mousemove", Uw.handleDrag), document.addEventListener("mouseup", Uw.handleEnd), Uw.setState({
              active: !0
            }, (function() {
              Pw && Pw(ww)
            }))
          })), nw(gw(Uw), "handleDrag", (function(ww) {
            ww.stopPropagation();
            var Pw = Uw.props.onChange,
              Fw = ww.target,
              Dw = Fw.className,
              uw = Fw.classList,
              jw = Fw.dataset;
            if (Pw && "rangeslider__labels" !== Dw) {
              var pw = Uw.position(ww);
              uw && uw.contains("rangeslider__label-item") && jw.value && (pw = parseFloat(jw.value)), Pw && Pw(pw, ww)
            }
          })), nw(gw(Uw), "handleEnd", (function(ww) {
            var Pw = Uw.props.onChangeComplete;
            Uw.setState({
              active: !1
            }, (function() {
              Pw && Pw(ww)
            })), document.removeEventListener("mousemove", Uw.handleDrag), document.removeEventListener("mouseup", Uw.handleEnd)
          })), nw(gw(Uw), "handleKeyDown", (function(ww) {
            ww.preventDefault();
            var Pw, Fw = ww.keyCode,
              Dw = Uw.props,
              uw = Dw.value,
              jw = Dw.min,
              pw = Dw.max,
              ow = Dw.step,
              Lw = Dw.onChange;
            switch (Fw) {
              case 38:
              case 39:
                Pw = uw + ow > pw ? pw : uw + ow, Lw && Lw(Pw, ww);
                break;
              case 37:
              case 40:
                Pw = uw - ow < jw ? jw : uw - ow, Lw && Lw(Pw, ww)
            }
          })), nw(gw(Uw), "getPositionFromValue", (function(ww) {
            var Pw = Uw.state.limit,
              Fw = Uw.props,
              Dw = Fw.min,
              uw = (ww - Dw) / (Fw.max - Dw);
            return Math.round(uw * Pw)
          })), nw(gw(Uw), "getValueFromPosition", (function(ww) {
            var Pw = Uw.state.limit,
              Fw = Uw.props,
              Dw = Fw.orientation,
              uw = Fw.min,
              jw = Fw.max,
              pw = Fw.step,
              Lw = (0, ow.clamp)(ww, 0, Pw) / (Pw || 1),
              Kw = pw * Math.round(Lw * (jw - uw) / pw),
              tw = "horizontal" === Dw ? Kw + uw : jw - Kw;
            return (0, ow.clamp)(tw, uw, jw)
          })), nw(gw(Uw), "position", (function(ww) {
            var Pw = Uw.state.grab,
              Fw = Uw.props,
              Dw = Fw.orientation,
              uw = Fw.reverse,
              jw = Uw.slider,
              pw = sw.orientation[Dw].coordinate,
              Lw = uw ? sw.orientation[Dw].reverseDirection : sw.orientation[Dw].direction,
              Kw = "client".concat((0, ow.capitalize)(pw)),
              tw = ww.touches ? ww.touches[0][Kw] : ww[Kw],
              ew = jw.getBoundingClientRect()[Lw],
              Qw = uw ? ew - tw - Pw : tw - ew - Pw;
            return Uw.getValueFromPosition(Qw)
          })), nw(gw(Uw), "coordinates", (function(ww) {
            var Pw = Uw.state,
              Fw = Pw.limit,
              Dw = Pw.grab,
              uw = Uw.props.orientation,
              jw = Uw.getValueFromPosition(ww),
              pw = Uw.getPositionFromValue(jw),
              ow = "horizontal" === uw ? pw + Dw : pw;
            return {
              fill: "horizontal" === uw ? ow : Fw - ow,
              handle: ow,
              label: ow
            }
          })), nw(gw(Uw), "renderLabels", (function(ww) {
            return (0, Lw.jsx)("ul", {
              ref: function(ww) {
                Uw.labels = ww
              },
              className: (0, Dw.default)("rangeslider__labels"),
              children: ww
            })
          })), Uw.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Uw
        }
        return Pw = jw, (Uw = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new pw.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ww = this,
              Pw = this.props,
              Uw = Pw.value,
              Fw = Pw.orientation,
              uw = Pw.className,
              jw = Pw.tooltip,
              pw = Pw.reverse,
              ow = Pw.labels,
              Kw = Pw.min,
              tw = Pw.max,
              Qw = Pw.handleLabel,
              hw = this.state.active,
              Ew = sw.orientation[Fw].dimension,
              Zw = pw ? sw.orientation[Fw].reverseDirection : sw.orientation[Fw].direction,
              gw = this.getPositionFromValue(Uw),
              Ww = this.coordinates(gw),
              aw = nw({}, Ew, "".concat(Ww.fill, "px")),
              Aw = nw({}, Zw, "".concat(Ww.handle, "px")),
              lw = jw && hw,
              dw = [],
              Hw = Object.keys(ow);
            if (Hw.length > 0) {
              var qw, Mw = ew(Hw = Hw.sort((function(ww, Pw) {
                return pw ? ww - Pw : Pw - ww
              })));
              try {
                for (Mw.s(); !(qw = Mw.n()).done;) {
                  var mw = qw.value,
                    fw = this.getPositionFromValue(mw),
                    Bw = this.coordinates(fw),
                    zw = nw({}, Zw, "".concat(Bw.label, "px"));
                  dw.push((0, Lw.jsx)("li", {
                    className: (0, Dw.default)("rangeslider__label-item"),
                    "data-value": mw,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: zw,
                    children: this.props.labels[mw]
                  }, mw))
                }
              } catch (Yw) {
                Mw.e(Yw)
              } finally {
                Mw.f()
              }
            }
            return (0, Lw.jsxs)("div", {
              ref: function(Pw) {
                ww.slider = Pw
              },
              className: (0, Dw.default)("rangeslider", "rangeslider-".concat(Fw), {
                "rangeslider-reverse": pw
              }, uw),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Kw,
              "aria-valuemax": tw,
              "aria-valuenow": Uw,
              "aria-orientation": Fw,
              children: [(0, Lw.jsx)("div", {
                className: "rangeslider__fill",
                style: aw
              }), (0, Lw.jsxs)("div", {
                ref: function(Pw) {
                  ww.handle = Pw
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Aw,
                tabIndex: 0,
                children: [lw && (0, Lw.jsx)("div", {
                  ref: function(Pw) {
                    ww.tooltip = Pw
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, Lw.jsx)("span", {
                    children: this.handleFormat(Uw)
                  })
                }), (0, Lw.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Qw
                })]
              }), ow && this.renderLabels(dw)]
            })
          }
        }]) && hw(Pw.prototype, Uw), Fw && hw(Pw, Fw), Object.defineProperty(Pw, "prototype", {
          writable: !1
        }), jw
      }(uw.Component);
    nw(aw, "propTypes", {
      min: jw.default.number,
      max: jw.default.number,
      step: jw.default.number,
      value: jw.default.number,
      orientation: jw.default.string,
      tooltip: jw.default.bool,
      reverse: jw.default.bool,
      labels: jw.default.object,
      handleLabel: jw.default.string,
      format: jw.default.func,
      onChangeStart: jw.default.func,
      onChange: jw.default.func,
      onChangeComplete: jw.default.func
    }), nw(aw, "defaultProps", {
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
    var Aw = aw;
    Pw.default = Aw
  },
  9699: (ww, Pw, Uw) => {
    var Fw;
    Pw.c = void 0;
    var Dw = ((Fw = Uw(9703)) && Fw.__esModule ? Fw : {
      default: Fw
    }).default;
    Pw.c = Dw
  },
  9714: (ww, Pw) => {
    Object.defineProperty(Pw, "__esModule", {
      value: !0
    }), Pw.capitalize = function(ww) {
      return ww.charAt(0).toUpperCase() + ww.substr(1)
    }, Pw.clamp = function(ww, Pw, Uw) {
      return Math.min(Math.max(ww, Pw), Uw)
    }
  },
  7971: (ww, Pw, Uw) => {
    var Fw = Uw(7974);

    function Dw() {}

    function uw() {}
    uw.resetWarningCache = Dw, ww.exports = function() {
      function ww(ww, Pw, Uw, Dw, uw, jw) {
        if (jw !== Fw) {
          var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pw.name = "Invariant Violation", pw
        }
      }

      function Pw() {
        return ww
      }
      ww.isRequired = ww;
      var Uw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: Pw,
        element: ww,
        elementType: ww,
        instanceOf: Pw,
        node: ww,
        objectOf: Pw,
        oneOf: Pw,
        oneOfType: Pw,
        shape: Pw,
        exact: Pw,
        checkPropTypes: uw,
        resetWarningCache: Dw
      };
      return Uw.PropTypes = Uw, Uw
    }
  },
  7966: (ww, Pw, Uw) => {
    ww.exports = Uw(7971)()
  },
  7974: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9710: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => dw
    });
    var Fw = function() {
        if ("undefined" !== typeof Map) return Map;

        function ww(ww, Pw) {
          var Uw = -1;
          return ww.some((function(ww, Fw) {
            return ww[0] === Pw && (Uw = Fw, !0)
          })), Uw
        }
        return function() {
          function Pw() {
            this.__entries__ = []
          }
          return Object.defineProperty(Pw.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Pw.prototype.get = function(Pw) {
            var Uw = ww(this.__entries__, Pw),
              Fw = this.__entries__[Uw];
            return Fw && Fw[1]
          }, Pw.prototype.set = function(Pw, Uw) {
            var Fw = ww(this.__entries__, Pw);
            ~Fw ? this.__entries__[Fw][1] = Uw : this.__entries__.push([Pw, Uw])
          }, Pw.prototype.delete = function(Pw) {
            var Uw = this.__entries__,
              Fw = ww(Uw, Pw);
            ~Fw && Uw.splice(Fw, 1)
          }, Pw.prototype.has = function(Pw) {
            return !!~ww(this.__entries__, Pw)
          }, Pw.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Pw.prototype.forEach = function(ww, Pw) {
            void 0 === Pw && (Pw = null);
            for (var Uw = 0, Fw = this.__entries__; Uw < Fw.length; Uw++) {
              var Dw = Fw[Uw];
              ww.call(Pw, Dw[1], Dw[0])
            }
          }, Pw
        }()
      }(),
      Dw = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      uw = "undefined" !== typeof Uw.g && Uw.g.Math === Math ? Uw.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      jw = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(uw) : function(ww) {
        return setTimeout((function() {
          return ww(Date.now())
        }), 1e3 / 60)
      };
    var pw = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      ow = "undefined" !== typeof MutationObserver,
      Lw = function() {
        function ww() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ww, Pw) {
            var Uw = !1,
              Fw = !1,
              Dw = 0;

            function uw() {
              Uw && (Uw = !1, ww()), Fw && ow()
            }

            function pw() {
              jw(uw)
            }

            function ow() {
              var ww = Date.now();
              if (Uw) {
                if (ww - Dw < 2) return;
                Fw = !0
              } else Uw = !0, Fw = !1, setTimeout(pw, Pw);
              Dw = ww
            }
            return ow
          }(this.refresh.bind(this), 20)
        }
        return ww.prototype.addObserver = function(ww) {
          ~this.observers_.indexOf(ww) || this.observers_.push(ww), this.connected_ || this.connect_()
        }, ww.prototype.removeObserver = function(ww) {
          var Pw = this.observers_,
            Uw = Pw.indexOf(ww);
          ~Uw && Pw.splice(Uw, 1), !Pw.length && this.connected_ && this.disconnect_()
        }, ww.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ww.prototype.updateObservers_ = function() {
          var ww = this.observers_.filter((function(ww) {
            return ww.gatherActive(), ww.hasActive()
          }));
          return ww.forEach((function(ww) {
            return ww.broadcastActive()
          })), ww.length > 0
        }, ww.prototype.connect_ = function() {
          Dw && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), ow ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ww.prototype.disconnect_ = function() {
          Dw && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ww.prototype.onTransitionEnd_ = function(ww) {
          var Pw = ww.propertyName,
            Uw = void 0 === Pw ? "" : Pw;
          pw.some((function(ww) {
            return !!~Uw.indexOf(ww)
          })) && this.refresh()
        }, ww.getInstance = function() {
          return this.instance_ || (this.instance_ = new ww), this.instance_
        }, ww.instance_ = null, ww
      }(),
      Kw = function(ww, Pw) {
        for (var Uw = 0, Fw = Object.keys(Pw); Uw < Fw.length; Uw++) {
          var Dw = Fw[Uw];
          Object.defineProperty(ww, Dw, {
            value: Pw[Dw],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ww
      },
      tw = function(ww) {
        return ww && ww.ownerDocument && ww.ownerDocument.defaultView || uw
      },
      ew = Ww(0, 0, 0, 0);

    function Qw(ww) {
      return parseFloat(ww) || 0
    }

    function hw(ww) {
      for (var Pw = [], Uw = 1; Uw < arguments.length; Uw++) Pw[Uw - 1] = arguments[Uw];
      return Pw.reduce((function(Pw, Uw) {
        return Pw + Qw(ww["border-" + Uw + "-width"])
      }), 0)
    }

    function Ew(ww) {
      var Pw = ww.clientWidth,
        Uw = ww.clientHeight;
      if (!Pw && !Uw) return ew;
      var Fw = tw(ww).getComputedStyle(ww),
        Dw = function(ww) {
          for (var Pw = {}, Uw = 0, Fw = ["top", "right", "bottom", "left"]; Uw < Fw.length; Uw++) {
            var Dw = Fw[Uw],
              uw = ww["padding-" + Dw];
            Pw[Dw] = Qw(uw)
          }
          return Pw
        }(Fw),
        uw = Dw.left + Dw.right,
        jw = Dw.top + Dw.bottom,
        pw = Qw(Fw.width),
        ow = Qw(Fw.height);
      if ("border-box" === Fw.boxSizing && (Math.round(pw + uw) !== Pw && (pw -= hw(Fw, "left", "right") + uw), Math.round(ow + jw) !== Uw && (ow -= hw(Fw, "top", "bottom") + jw)), ! function(ww) {
          return ww === tw(ww).document.documentElement
        }(ww)) {
        var Lw = Math.round(pw + uw) - Pw,
          Kw = Math.round(ow + jw) - Uw;
        1 !== Math.abs(Lw) && (pw -= Lw), 1 !== Math.abs(Kw) && (ow -= Kw)
      }
      return Ww(Dw.left, Dw.top, pw, ow)
    }
    var Zw = "undefined" !== typeof SVGGraphicsElement ? function(ww) {
      return ww instanceof tw(ww).SVGGraphicsElement
    } : function(ww) {
      return ww instanceof tw(ww).SVGElement && "function" === typeof ww.getBBox
    };

    function gw(ww) {
      return Dw ? Zw(ww) ? function(ww) {
        var Pw = ww.getBBox();
        return Ww(0, 0, Pw.width, Pw.height)
      }(ww) : Ew(ww) : ew
    }

    function Ww(ww, Pw, Uw, Fw) {
      return {
        x: ww,
        y: Pw,
        width: Uw,
        height: Fw
      }
    }
    var nw = function() {
        function ww(ww) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Ww(0, 0, 0, 0), this.target = ww
        }
        return ww.prototype.isActive = function() {
          var ww = gw(this.target);
          return this.contentRect_ = ww, ww.width !== this.broadcastWidth || ww.height !== this.broadcastHeight
        }, ww.prototype.broadcastRect = function() {
          var ww = this.contentRect_;
          return this.broadcastWidth = ww.width, this.broadcastHeight = ww.height, ww
        }, ww
      }(),
      sw = function(ww, Pw) {
        var Uw = function(ww) {
          var Pw = ww.x,
            Uw = ww.y,
            Fw = ww.width,
            Dw = ww.height,
            uw = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            jw = Object.create(uw.prototype);
          return Kw(jw, {
            x: Pw,
            y: Uw,
            width: Fw,
            height: Dw,
            top: Uw,
            right: Pw + Fw,
            bottom: Dw + Uw,
            left: Pw
          }), jw
        }(Pw);
        Kw(this, {
          target: ww,
          contentRect: Uw
        })
      },
      aw = function() {
        function ww(ww, Pw, Uw) {
          if (this.activeObservations_ = [], this.observations_ = new Fw, "function" !== typeof ww) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ww, this.controller_ = Pw, this.callbackCtx_ = Uw
        }
        return ww.prototype.observe = function(ww) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ww instanceof tw(ww).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Pw = this.observations_;
            Pw.has(ww) || (Pw.set(ww, new nw(ww)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ww.prototype.unobserve = function(ww) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ww instanceof tw(ww).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Pw = this.observations_;
            Pw.has(ww) && (Pw.delete(ww), Pw.size || this.controller_.removeObserver(this))
          }
        }, ww.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ww.prototype.gatherActive = function() {
          var ww = this;
          this.clearActive(), this.observations_.forEach((function(Pw) {
            Pw.isActive() && ww.activeObservations_.push(Pw)
          }))
        }, ww.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ww = this.callbackCtx_,
              Pw = this.activeObservations_.map((function(ww) {
                return new sw(ww.target, ww.broadcastRect())
              }));
            this.callback_.call(ww, Pw, ww), this.clearActive()
          }
        }, ww.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ww.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ww
      }(),
      Aw = "undefined" !== typeof WeakMap ? new WeakMap : new Fw,
      lw = function ww(Pw) {
        if (!(this instanceof ww)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Uw = Lw.getInstance(),
          Fw = new aw(Pw, Uw, this);
        Aw.set(this, Fw)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ww) {
      lw.prototype[ww] = function() {
        var Pw;
        return (Pw = Aw.get(this))[ww].apply(Pw, arguments)
      }
    }));
    const dw = "undefined" !== typeof uw.ResizeObserver ? uw.ResizeObserver : lw
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);