export const id = 161;
export const ids = [161];
export const modules = {
  10301: (ee, Pe, Ne) => {
    function Me(ee) {
      return Me = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, Me(ee)
    }
    Object.defineProperty(Pe, "__esModule", {
      value: !0
    }), Pe.default = void 0;
    var qe = xe(Ne(1373)),
      ye = function(ee, Pe) {
        if (!Pe && ee && ee.__esModule) return ee;
        if (null === ee || "object" !== Me(ee) && "function" !== typeof ee) return {
          default: ee
        };
        var Ne = Qe(Pe);
        if (Ne && Ne.has(ee)) return Ne.get(ee);
        var qe = {},
          ye = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var Ye in ee)
          if ("default" !== Ye && Object.prototype.hasOwnProperty.call(ee, Ye)) {
            var te = ye ? Object.getOwnPropertyDescriptor(ee, Ye) : null;
            te && (te.get || te.set) ? Object.defineProperty(qe, Ye, te) : qe[Ye] = ee[Ye]
          } qe.default = ee, Ne && Ne.set(ee, qe);
        return qe
      }(Ne(64)),
      Ye = xe(Ne(8068)),
      te = xe(Ne(10306)),
      le = Ne(10313),
      se = Ne(1411);

    function Qe(ee) {
      if ("function" !== typeof WeakMap) return null;
      var Pe = new WeakMap,
        Ne = new WeakMap;
      return (Qe = function(ee) {
        return ee ? Ne : Pe
      })(ee)
    }

    function xe(ee) {
      return ee && ee.__esModule ? ee : {
        default: ee
      }
    }

    function Re(ee, Pe) {
      var Ne = "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
      if (!Ne) {
        if (Array.isArray(ee) || (Ne = function(ee, Pe) {
            if (!ee) return;
            if ("string" === typeof ee) return Le(ee, Pe);
            var Ne = Object.prototype.toString.call(ee).slice(8, -1);
            "Object" === Ne && ee.constructor && (Ne = ee.constructor.name);
            if ("Map" === Ne || "Set" === Ne) return Array.from(ee);
            if ("Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne)) return Le(ee, Pe)
          }(ee)) || Pe && ee && "number" === typeof ee.length) {
          Ne && (ee = Ne);
          var Me = 0,
            qe = function() {};
          return {
            s: qe,
            n: function() {
              return Me >= ee.length ? {
                done: !0
              } : {
                done: !1,
                value: ee[Me++]
              }
            },
            e: function(ee) {
              throw ee
            },
            f: qe
          }
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }
      var ye, Ye = !0,
        te = !1;
      return {
        s: function() {
          Ne = Ne.call(ee)
        },
        n: function() {
          var ee = Ne.next();
          return Ye = ee.done, ee
        },
        e: function(ee) {
          te = !0, ye = ee
        },
        f: function() {
          try {
            Ye || null == Ne.return || Ne.return()
          } finally {
            if (te) throw ye
          }
        }
      }
    }

    function Le(ee, Pe) {
      (null == Pe || Pe > ee.length) && (Pe = ee.length);
      for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
      return Me
    }

    function me(ee, Pe) {
      for (var Ne = 0; Ne < Pe.length; Ne++) {
        var Me = Pe[Ne];
        Me.enumerable = Me.enumerable || !1, Me.configurable = !0, "value" in Me && (Me.writable = !0), Object.defineProperty(ee, Me.key, Me)
      }
    }

    function he(ee, Pe) {
      return he = Object.setPrototypeOf || function(ee, Pe) {
        return ee.__proto__ = Pe, ee
      }, he(ee, Pe)
    }

    function ue(ee) {
      var Pe = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ee) {
          return !1
        }
      }();
      return function() {
        var Ne, qe = Xe(ee);
        if (Pe) {
          var ye = Xe(this).constructor;
          Ne = Reflect.construct(qe, arguments, ye)
        } else Ne = qe.apply(this, arguments);
        return function(ee, Pe) {
          if (Pe && ("object" === Me(Pe) || "function" === typeof Pe)) return Pe;
          if (void 0 !== Pe) throw new TypeError("Derived constructors may only return object or undefined");
          return He(ee)
        }(this, Ne)
      }
    }

    function He(ee) {
      if (void 0 === ee) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ee
    }

    function Xe(ee) {
      return Xe = Object.setPrototypeOf ? Object.getPrototypeOf : function(ee) {
        return ee.__proto__ || Object.getPrototypeOf(ee)
      }, Xe(ee)
    }

    function de(ee, Pe, Ne) {
      return Pe in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }
    var Ve = {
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
      Fe = function(ee) {
        ! function(ee, Pe) {
          if ("function" !== typeof Pe && null !== Pe) throw new TypeError("Super expression must either be null or a function");
          Object.defineProperty(ee, "prototype", {
            value: Object.create(Pe && Pe.prototype, {
              constructor: {
                value: ee,
                writable: !0,
                configurable: !0
              }
            }),
            writable: !1
          }), Pe && he(ee, Pe)
        }(Ye, ee);
        var Pe, Ne, Me, ye = ue(Ye);

        function Ye(ee, Pe) {
          var Ne;
          return function(ee, Pe) {
            if (!(ee instanceof Pe)) throw new TypeError("Cannot call a class as a function")
          }(this, Ye), de(He(Ne = ye.call(this, ee, Pe)), "handleFormat", (function(ee) {
            var Pe = Ne.props.format;
            return Pe ? Pe(ee) : ee
          })), de(He(Ne), "handleUpdate", (function() {
            if (Ne.slider) {
              var ee = Ne.props.orientation,
                Pe = (0, le.capitalize)(Ve.orientation[ee].dimension),
                Me = Ne.slider["offset".concat(Pe)],
                qe = Ne.handle["offset".concat(Pe)];
              Ne.setState({
                limit: Me - qe,
                grab: qe / 2
              })
            }
          })), de(He(Ne), "handleStart", (function(ee) {
            var Pe = Ne.props.onChangeStart;
            document.addEventListener("mousemove", Ne.handleDrag), document.addEventListener("mouseup", Ne.handleEnd), Ne.setState({
              active: !0
            }, (function() {
              Pe && Pe(ee)
            }))
          })), de(He(Ne), "handleDrag", (function(ee) {
            ee.stopPropagation();
            var Pe = Ne.props.onChange,
              Me = ee.target,
              qe = Me.className,
              ye = Me.classList,
              Ye = Me.dataset;
            if (Pe && "rangeslider__labels" !== qe) {
              var te = Ne.position(ee);
              ye && ye.contains("rangeslider__label-item") && Ye.value && (te = parseFloat(Ye.value)), Pe && Pe(te, ee)
            }
          })), de(He(Ne), "handleEnd", (function(ee) {
            var Pe = Ne.props.onChangeComplete;
            Ne.setState({
              active: !1
            }, (function() {
              Pe && Pe(ee)
            })), document.removeEventListener("mousemove", Ne.handleDrag), document.removeEventListener("mouseup", Ne.handleEnd)
          })), de(He(Ne), "handleKeyDown", (function(ee) {
            ee.preventDefault();
            var Pe, Me = ee.keyCode,
              qe = Ne.props,
              ye = qe.value,
              Ye = qe.min,
              te = qe.max,
              le = qe.step,
              se = qe.onChange;
            switch (Me) {
              case 38:
              case 39:
                Pe = ye + le > te ? te : ye + le, se && se(Pe, ee);
                break;
              case 37:
              case 40:
                Pe = ye - le < Ye ? Ye : ye - le, se && se(Pe, ee)
            }
          })), de(He(Ne), "getPositionFromValue", (function(ee) {
            var Pe = Ne.state.limit,
              Me = Ne.props,
              qe = Me.min,
              ye = (ee - qe) / (Me.max - qe);
            return Math.round(ye * Pe)
          })), de(He(Ne), "getValueFromPosition", (function(ee) {
            var Pe = Ne.state.limit,
              Me = Ne.props,
              qe = Me.orientation,
              ye = Me.min,
              Ye = Me.max,
              te = Me.step,
              se = (0, le.clamp)(ee, 0, Pe) / (Pe || 1),
              Qe = te * Math.round(se * (Ye - ye) / te),
              xe = "horizontal" === qe ? Qe + ye : Ye - Qe;
            return (0, le.clamp)(xe, ye, Ye)
          })), de(He(Ne), "position", (function(ee) {
            var Pe = Ne.state.grab,
              Me = Ne.props,
              qe = Me.orientation,
              ye = Me.reverse,
              Ye = Ne.slider,
              te = Ve.orientation[qe].coordinate,
              se = ye ? Ve.orientation[qe].reverseDirection : Ve.orientation[qe].direction,
              Qe = "client".concat((0, le.capitalize)(te)),
              xe = ee.touches ? ee.touches[0][Qe] : ee[Qe],
              Re = Ye.getBoundingClientRect()[se],
              Le = ye ? Re - xe - Pe : xe - Re - Pe;
            return Ne.getValueFromPosition(Le)
          })), de(He(Ne), "coordinates", (function(ee) {
            var Pe = Ne.state,
              Me = Pe.limit,
              qe = Pe.grab,
              ye = Ne.props.orientation,
              Ye = Ne.getValueFromPosition(ee),
              te = Ne.getPositionFromValue(Ye),
              le = "horizontal" === ye ? te + qe : te;
            return {
              fill: "horizontal" === ye ? le : Me - le,
              handle: le,
              label: le
            }
          })), de(He(Ne), "renderLabels", (function(ee) {
            return (0, se.jsx)("ul", {
              ref: function(ee) {
                Ne.labels = ee
              },
              className: (0, qe.default)("rangeslider__labels"),
              children: ee
            })
          })), Ne.state = {
            active: !1,
            limit: 0,
            grab: 0
          }, Ne
        }
        return Pe = Ye, (Ne = [{
          key: "componentDidMount",
          value: function() {
            this.handleUpdate(), new te.default(this.handleUpdate).observe(this.slider)
          }
        }, {
          key: "render",
          value: function() {
            var ee = this,
              Pe = this.props,
              Ne = Pe.value,
              Me = Pe.orientation,
              ye = Pe.className,
              Ye = Pe.tooltip,
              te = Pe.reverse,
              le = Pe.labels,
              Qe = Pe.min,
              xe = Pe.max,
              Le = Pe.handleLabel,
              me = this.state.active,
              he = Ve.orientation[Me].dimension,
              ue = te ? Ve.orientation[Me].reverseDirection : Ve.orientation[Me].direction,
              He = this.getPositionFromValue(Ne),
              Xe = this.coordinates(He),
              Fe = de({}, he, "".concat(Xe.fill, "px")),
              Se = de({}, ue, "".concat(Xe.handle, "px")),
              Ze = Ye && me,
              je = [],
              Ke = Object.keys(le);
            if (Ke.length > 0) {
              var ze, We = Re(Ke = Ke.sort((function(ee, Pe) {
                return te ? ee - Pe : Pe - ee
              })));
              try {
                for (We.s(); !(ze = We.n()).done;) {
                  var ke = ze.value,
                    De = this.getPositionFromValue(ke),
                    Je = this.coordinates(De),
                    ve = de({}, ue, "".concat(Je.label, "px"));
                  je.push((0, se.jsx)("li", {
                    className: (0, qe.default)("rangeslider__label-item"),
                    "data-value": ke,
                    onMouseDown: this.handleDrag,
                    onTouchStart: this.handleStart,
                    onTouchEnd: this.handleEnd,
                    style: ve,
                    children: this.props.labels[ke]
                  }, ke))
                }
              } catch (pe) {
                We.e(pe)
              } finally {
                We.f()
              }
            }
            return (0, se.jsxs)("div", {
              ref: function(Pe) {
                ee.slider = Pe
              },
              className: (0, qe.default)("rangeslider", "rangeslider-".concat(Me), {
                "rangeslider-reverse": te
              }, ye),
              onMouseDown: this.handleDrag,
              onMouseUp: this.handleEnd,
              onTouchStart: this.handleStart,
              onTouchEnd: this.handleEnd,
              "aria-valuemin": Qe,
              "aria-valuemax": xe,
              "aria-valuenow": Ne,
              "aria-orientation": Me,
              children: [(0, se.jsx)("div", {
                className: "rangeslider__fill",
                style: Fe
              }), (0, se.jsxs)("div", {
                ref: function(Pe) {
                  ee.handle = Pe
                },
                className: "rangeslider__handle",
                onMouseDown: this.handleStart,
                onTouchMove: this.handleDrag,
                onTouchEnd: this.handleEnd,
                onKeyDown: this.handleKeyDown,
                style: Se,
                tabIndex: 0,
                children: [Ze && (0, se.jsx)("div", {
                  ref: function(Pe) {
                    ee.tooltip = Pe
                  },
                  className: "rangeslider__handle-tooltip",
                  children: (0, se.jsx)("span", {
                    children: this.handleFormat(Ne)
                  })
                }), (0, se.jsx)("div", {
                  className: "rangeslider__handle-label",
                  children: Le
                })]
              }), le && this.renderLabels(je)]
            })
          }
        }]) && me(Pe.prototype, Ne), Me && me(Pe, Me), Object.defineProperty(Pe, "prototype", {
          writable: !1
        }), Ye
      }(ye.Component);
    de(Fe, "propTypes", {
      min: Ye.default.number,
      max: Ye.default.number,
      step: Ye.default.number,
      value: Ye.default.number,
      orientation: Ye.default.string,
      tooltip: Ye.default.bool,
      reverse: Ye.default.bool,
      labels: Ye.default.object,
      handleLabel: Ye.default.string,
      format: Ye.default.func,
      onChangeStart: Ye.default.func,
      onChange: Ye.default.func,
      onChangeComplete: Ye.default.func
    }), de(Fe, "defaultProps", {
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
    var Se = Fe;
    Pe.default = Se
  },
  10293: (ee, Pe, Ne) => {
    var Me;
    Pe.e = void 0;
    var qe = ((Me = Ne(10301)) && Me.__esModule ? Me : {
      default: Me
    }).default;
    Pe.e = qe
  },
  10313: (ee, Pe) => {
    Object.defineProperty(Pe, "__esModule", {
      value: !0
    }), Pe.capitalize = function(ee) {
      return ee.charAt(0).toUpperCase() + ee.substr(1)
    }, Pe.clamp = function(ee, Pe, Ne) {
      return Math.min(Math.max(ee, Pe), Ne)
    }
  },
  8075: (ee, Pe, Ne) => {
    var Me = Ne(8081);

    function qe() {}

    function ye() {}
    ye.resetWarningCache = qe, ee.exports = function() {
      function ee(ee, Pe, Ne, qe, ye, Ye) {
        if (Ye !== Me) {
          var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw te.name = "Invariant Violation", te
        }
      }

      function Pe() {
        return ee
      }
      ee.isRequired = ee;
      var Ne = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Pe,
        element: ee,
        elementType: ee,
        instanceOf: Pe,
        node: ee,
        objectOf: Pe,
        oneOf: Pe,
        oneOfType: Pe,
        shape: Pe,
        exact: Pe,
        checkPropTypes: ye,
        resetWarningCache: qe
      };
      return Ne.PropTypes = Ne, Ne
    }
  },
  8068: (ee, Pe, Ne) => {
    ee.exports = Ne(8075)()
  },
  8081: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  10306: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => je
    });
    var Me = function() {
        if ("undefined" !== typeof Map) return Map;

        function ee(ee, Pe) {
          var Ne = -1;
          return ee.some((function(ee, Me) {
            return ee[0] === Pe && (Ne = Me, !0)
          })), Ne
        }
        return function() {
          function Pe() {
            this.__entries__ = []
          }
          return Object.defineProperty(Pe.prototype, "size", {
            get: function() {
              return this.__entries__.length
            },
            enumerable: !0,
            configurable: !0
          }), Pe.prototype.get = function(Pe) {
            var Ne = ee(this.__entries__, Pe),
              Me = this.__entries__[Ne];
            return Me && Me[1]
          }, Pe.prototype.set = function(Pe, Ne) {
            var Me = ee(this.__entries__, Pe);
            ~Me ? this.__entries__[Me][1] = Ne : this.__entries__.push([Pe, Ne])
          }, Pe.prototype.delete = function(Pe) {
            var Ne = this.__entries__,
              Me = ee(Ne, Pe);
            ~Me && Ne.splice(Me, 1)
          }, Pe.prototype.has = function(Pe) {
            return !!~ee(this.__entries__, Pe)
          }, Pe.prototype.clear = function() {
            this.__entries__.splice(0)
          }, Pe.prototype.forEach = function(ee, Pe) {
            void 0 === Pe && (Pe = null);
            for (var Ne = 0, Me = this.__entries__; Ne < Me.length; Ne++) {
              var qe = Me[Ne];
              ee.call(Pe, qe[1], qe[0])
            }
          }, Pe
        }()
      }(),
      qe = "undefined" !== typeof window && "undefined" !== typeof document && window.document === document,
      ye = "undefined" !== typeof Ne.g && Ne.g.Math === Math ? Ne.g : "undefined" !== typeof self && self.Math === Math ? self : "undefined" !== typeof window && window.Math === Math ? window : Function("return this")(),
      Ye = "function" === typeof requestAnimationFrame ? requestAnimationFrame.bind(ye) : function(ee) {
        return setTimeout((function() {
          return ee(Date.now())
        }), 1e3 / 60)
      };
    var te = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
      le = "undefined" !== typeof MutationObserver,
      se = function() {
        function ee() {
          this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ee, Pe) {
            var Ne = !1,
              Me = !1,
              qe = 0;

            function ye() {
              Ne && (Ne = !1, ee()), Me && le()
            }

            function te() {
              Ye(ye)
            }

            function le() {
              var ee = Date.now();
              if (Ne) {
                if (ee - qe < 2) return;
                Me = !0
              } else Ne = !0, Me = !1, setTimeout(te, Pe);
              qe = ee
            }
            return le
          }(this.refresh.bind(this), 20)
        }
        return ee.prototype.addObserver = function(ee) {
          ~this.observers_.indexOf(ee) || this.observers_.push(ee), this.connected_ || this.connect_()
        }, ee.prototype.removeObserver = function(ee) {
          var Pe = this.observers_,
            Ne = Pe.indexOf(ee);
          ~Ne && Pe.splice(Ne, 1), !Pe.length && this.connected_ && this.disconnect_()
        }, ee.prototype.refresh = function() {
          this.updateObservers_() && this.refresh()
        }, ee.prototype.updateObservers_ = function() {
          var ee = this.observers_.filter((function(ee) {
            return ee.gatherActive(), ee.hasActive()
          }));
          return ee.forEach((function(ee) {
            return ee.broadcastActive()
          })), ee.length > 0
        }, ee.prototype.connect_ = function() {
          qe && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), le ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
            attributes: !0,
            childList: !0,
            characterData: !0,
            subtree: !0
          })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
        }, ee.prototype.disconnect_ = function() {
          qe && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
        }, ee.prototype.onTransitionEnd_ = function(ee) {
          var Pe = ee.propertyName,
            Ne = void 0 === Pe ? "" : Pe;
          te.some((function(ee) {
            return !!~Ne.indexOf(ee)
          })) && this.refresh()
        }, ee.getInstance = function() {
          return this.instance_ || (this.instance_ = new ee), this.instance_
        }, ee.instance_ = null, ee
      }(),
      Qe = function(ee, Pe) {
        for (var Ne = 0, Me = Object.keys(Pe); Ne < Me.length; Ne++) {
          var qe = Me[Ne];
          Object.defineProperty(ee, qe, {
            value: Pe[qe],
            enumerable: !1,
            writable: !1,
            configurable: !0
          })
        }
        return ee
      },
      xe = function(ee) {
        return ee && ee.ownerDocument && ee.ownerDocument.defaultView || ye
      },
      Re = Xe(0, 0, 0, 0);

    function Le(ee) {
      return parseFloat(ee) || 0
    }

    function me(ee) {
      for (var Pe = [], Ne = 1; Ne < arguments.length; Ne++) Pe[Ne - 1] = arguments[Ne];
      return Pe.reduce((function(Pe, Ne) {
        return Pe + Le(ee["border-" + Ne + "-width"])
      }), 0)
    }

    function he(ee) {
      var Pe = ee.clientWidth,
        Ne = ee.clientHeight;
      if (!Pe && !Ne) return Re;
      var Me = xe(ee).getComputedStyle(ee),
        qe = function(ee) {
          for (var Pe = {}, Ne = 0, Me = ["top", "right", "bottom", "left"]; Ne < Me.length; Ne++) {
            var qe = Me[Ne],
              ye = ee["padding-" + qe];
            Pe[qe] = Le(ye)
          }
          return Pe
        }(Me),
        ye = qe.left + qe.right,
        Ye = qe.top + qe.bottom,
        te = Le(Me.width),
        le = Le(Me.height);
      if ("border-box" === Me.boxSizing && (Math.round(te + ye) !== Pe && (te -= me(Me, "left", "right") + ye), Math.round(le + Ye) !== Ne && (le -= me(Me, "top", "bottom") + Ye)), ! function(ee) {
          return ee === xe(ee).document.documentElement
        }(ee)) {
        var se = Math.round(te + ye) - Pe,
          Qe = Math.round(le + Ye) - Ne;
        1 !== Math.abs(se) && (te -= se), 1 !== Math.abs(Qe) && (le -= Qe)
      }
      return Xe(qe.left, qe.top, te, le)
    }
    var ue = "undefined" !== typeof SVGGraphicsElement ? function(ee) {
      return ee instanceof xe(ee).SVGGraphicsElement
    } : function(ee) {
      return ee instanceof xe(ee).SVGElement && "function" === typeof ee.getBBox
    };

    function He(ee) {
      return qe ? ue(ee) ? function(ee) {
        var Pe = ee.getBBox();
        return Xe(0, 0, Pe.width, Pe.height)
      }(ee) : he(ee) : Re
    }

    function Xe(ee, Pe, Ne, Me) {
      return {
        x: ee,
        y: Pe,
        width: Ne,
        height: Me
      }
    }
    var de = function() {
        function ee(ee) {
          this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Xe(0, 0, 0, 0), this.target = ee
        }
        return ee.prototype.isActive = function() {
          var ee = He(this.target);
          return this.contentRect_ = ee, ee.width !== this.broadcastWidth || ee.height !== this.broadcastHeight
        }, ee.prototype.broadcastRect = function() {
          var ee = this.contentRect_;
          return this.broadcastWidth = ee.width, this.broadcastHeight = ee.height, ee
        }, ee
      }(),
      Ve = function(ee, Pe) {
        var Ne = function(ee) {
          var Pe = ee.x,
            Ne = ee.y,
            Me = ee.width,
            qe = ee.height,
            ye = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
            Ye = Object.create(ye.prototype);
          return Qe(Ye, {
            x: Pe,
            y: Ne,
            width: Me,
            height: qe,
            top: Ne,
            right: Pe + Me,
            bottom: qe + Ne,
            left: Pe
          }), Ye
        }(Pe);
        Qe(this, {
          target: ee,
          contentRect: Ne
        })
      },
      Fe = function() {
        function ee(ee, Pe, Ne) {
          if (this.activeObservations_ = [], this.observations_ = new Me, "function" !== typeof ee) throw new TypeError("The callback provided as parameter 1 is not a function.");
          this.callback_ = ee, this.controller_ = Pe, this.callbackCtx_ = Ne
        }
        return ee.prototype.observe = function(ee) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ee instanceof xe(ee).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Pe = this.observations_;
            Pe.has(ee) || (Pe.set(ee, new de(ee)), this.controller_.addObserver(this), this.controller_.refresh())
          }
        }, ee.prototype.unobserve = function(ee) {
          if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
          if ("undefined" !== typeof Element && Element instanceof Object) {
            if (!(ee instanceof xe(ee).Element)) throw new TypeError('parameter 1 is not of type "Element".');
            var Pe = this.observations_;
            Pe.has(ee) && (Pe.delete(ee), Pe.size || this.controller_.removeObserver(this))
          }
        }, ee.prototype.disconnect = function() {
          this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
        }, ee.prototype.gatherActive = function() {
          var ee = this;
          this.clearActive(), this.observations_.forEach((function(Pe) {
            Pe.isActive() && ee.activeObservations_.push(Pe)
          }))
        }, ee.prototype.broadcastActive = function() {
          if (this.hasActive()) {
            var ee = this.callbackCtx_,
              Pe = this.activeObservations_.map((function(ee) {
                return new Ve(ee.target, ee.broadcastRect())
              }));
            this.callback_.call(ee, Pe, ee), this.clearActive()
          }
        }, ee.prototype.clearActive = function() {
          this.activeObservations_.splice(0)
        }, ee.prototype.hasActive = function() {
          return this.activeObservations_.length > 0
        }, ee
      }(),
      Se = "undefined" !== typeof WeakMap ? new WeakMap : new Me,
      Ze = function ee(Pe) {
        if (!(this instanceof ee)) throw new TypeError("Cannot call a class as a function.");
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        var Ne = se.getInstance(),
          Me = new Fe(Pe, Ne, this);
        Se.set(this, Me)
      };
    ["observe", "unobserve", "disconnect"].forEach((function(ee) {
      Ze.prototype[ee] = function() {
        var Pe;
        return (Pe = Se.get(this))[ee].apply(Pe, arguments)
      }
    }));
    const je = "undefined" !== typeof ye.ResizeObserver ? ye.ResizeObserver : Ze
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);