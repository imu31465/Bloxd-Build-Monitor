export const id = 311;
export const ids = [311];
export const modules = {
  55261: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    class Be {}
    Be.AUTOSAMPLERSUFFIX = "Sampler", Be.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Be.ALPHA_DISABLE = 0, Be.ALPHA_ADD = 1, Be.ALPHA_COMBINE = 2, Be.ALPHA_SUBTRACT = 3, Be.ALPHA_MULTIPLY = 4, Be.ALPHA_MAXIMIZED = 5, Be.ALPHA_ONEONE = 6, Be.ALPHA_PREMULTIPLIED = 7, Be.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Be.ALPHA_INTERPOLATE = 9, Be.ALPHA_SCREENMODE = 10, Be.ALPHA_ONEONE_ONEONE = 11, Be.ALPHA_ALPHATOCOLOR = 12, Be.ALPHA_REVERSEONEMINUS = 13, Be.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Be.ALPHA_ONEONE_ONEZERO = 15, Be.ALPHA_EXCLUSION = 16, Be.ALPHA_LAYER_ACCUMULATE = 17, Be.ALPHA_MIN = 18, Be.ALPHA_MAX = 19, Be.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Be.ALPHA_REPLACE_COLOR = 21, Be.ALPHA_EQUATION_ADD = 0, Be.ALPHA_EQUATION_SUBSTRACT = 1, Be.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Be.ALPHA_EQUATION_MAX = 3, Be.ALPHA_EQUATION_MIN = 4, Be.ALPHA_EQUATION_DARKEN = 5, Be.DELAYLOADSTATE_NONE = 0, Be.DELAYLOADSTATE_LOADED = 1, Be.DELAYLOADSTATE_LOADING = 2, Be.DELAYLOADSTATE_NOTLOADED = 4, Be.NEVER = 512, Be.ALWAYS = 519, Be.LESS = 513, Be.EQUAL = 514, Be.LEQUAL = 515, Be.GREATER = 516, Be.GEQUAL = 518, Be.NOTEQUAL = 517, Be.KEEP = 7680, Be.ZERO = 0, Be.REPLACE = 7681, Be.INCR = 7682, Be.DECR = 7683, Be.INVERT = 5386, Be.INCR_WRAP = 34055, Be.DECR_WRAP = 34056, Be.TEXTURE_CLAMP_ADDRESSMODE = 0, Be.TEXTURE_WRAP_ADDRESSMODE = 1, Be.TEXTURE_MIRROR_ADDRESSMODE = 2, Be.TEXTURE_REPETITION_NONE = 0, Be.TEXTURE_REPETITION_NOISE_BLEND = 1, Be.TEXTURE_REPETITION_HEX_TILING = 2, Be.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Be.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Be.TEXTURE_CREATIONFLAG_STORAGE = 1, Be.TEXTUREFORMAT_ALPHA = 0, Be.TEXTUREFORMAT_LUMINANCE = 1, Be.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Be.TEXTUREFORMAT_RGB = 4, Be.TEXTUREFORMAT_RGBA = 5, Be.TEXTUREFORMAT_RED = 6, Be.TEXTUREFORMAT_R = 6, Be.TEXTUREFORMAT_R16_UNORM = 33322, Be.TEXTUREFORMAT_RG16_UNORM = 33324, Be.TEXTUREFORMAT_RGB16_UNORM = 32852, Be.TEXTUREFORMAT_RGBA16_UNORM = 32859, Be.TEXTUREFORMAT_R16_SNORM = 36760, Be.TEXTUREFORMAT_RG16_SNORM = 36761, Be.TEXTUREFORMAT_RGB16_SNORM = 36762, Be.TEXTUREFORMAT_RGBA16_SNORM = 36763, Be.TEXTUREFORMAT_RG = 7, Be.TEXTUREFORMAT_RED_INTEGER = 8, Be.TEXTUREFORMAT_R_INTEGER = 8, Be.TEXTUREFORMAT_RG_INTEGER = 9, Be.TEXTUREFORMAT_RGB_INTEGER = 10, Be.TEXTUREFORMAT_RGBA_INTEGER = 11, Be.TEXTUREFORMAT_BGRA = 12, Be.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Be.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Be.TEXTUREFORMAT_DEPTH16 = 15, Be.TEXTUREFORMAT_DEPTH24 = 16, Be.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Be.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Be.TEXTUREFORMAT_STENCIL8 = 19, Be.TEXTUREFORMAT_UNDEFINED = 4294967295, Be.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Be.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Be.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Be.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Be.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Be.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Be.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Be.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Be.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Be.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Be.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Be.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Be.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Be.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Be.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Be.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Be.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Be.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Be.TEXTURETYPE_UNSIGNED_BYTE = 0, Be.TEXTURETYPE_UNSIGNED_INT = 0, Be.TEXTURETYPE_FLOAT = 1, Be.TEXTURETYPE_HALF_FLOAT = 2, Be.TEXTURETYPE_BYTE = 3, Be.TEXTURETYPE_SHORT = 4, Be.TEXTURETYPE_UNSIGNED_SHORT = 5, Be.TEXTURETYPE_INT = 6, Be.TEXTURETYPE_UNSIGNED_INTEGER = 7, Be.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Be.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Be.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Be.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Be.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Be.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Be.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Be.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Be.TEXTURETYPE_UNDEFINED = 16, Be.TEXTURE_2D = 3553, Be.TEXTURE_2D_ARRAY = 35866, Be.TEXTURE_CUBE_MAP = 34067, Be.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Be.TEXTURE_3D = 32879, Be.TEXTURE_NEAREST_SAMPLINGMODE = 1, Be.TEXTURE_NEAREST_NEAREST = 1, Be.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Be.TEXTURE_LINEAR_LINEAR = 2, Be.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Be.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Be.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Be.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Be.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Be.TEXTURE_NEAREST_LINEAR = 7, Be.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Be.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Be.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Be.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Be.TEXTURE_LINEAR_NEAREST = 12, Be.TEXTURE_EXPLICIT_MODE = 0, Be.TEXTURE_SPHERICAL_MODE = 1, Be.TEXTURE_PLANAR_MODE = 2, Be.TEXTURE_CUBIC_MODE = 3, Be.TEXTURE_PROJECTION_MODE = 4, Be.TEXTURE_SKYBOX_MODE = 5, Be.TEXTURE_INVCUBIC_MODE = 6, Be.TEXTURE_EQUIRECTANGULAR_MODE = 7, Be.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Be.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Be.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Be.TEXTURE_FILTERING_QUALITY_HIGH = 64, Be.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Be.TEXTURE_FILTERING_QUALITY_LOW = 8, Be.SCALEMODE_FLOOR = 1, Be.SCALEMODE_NEAREST = 2, Be.SCALEMODE_CEILING = 3, Be.MATERIAL_TextureDirtyFlag = 1, Be.MATERIAL_LightDirtyFlag = 2, Be.MATERIAL_FresnelDirtyFlag = 4, Be.MATERIAL_AttributesDirtyFlag = 8, Be.MATERIAL_MiscDirtyFlag = 16, Be.MATERIAL_PrePassDirtyFlag = 32, Be.MATERIAL_ImageProcessingDirtyFlag = 64, Be.MATERIAL_AllDirtyFlag = 127, Be.MATERIAL_TriangleFillMode = 0, Be.MATERIAL_WireFrameFillMode = 1, Be.MATERIAL_PointFillMode = 2, Be.MATERIAL_PointListDrawMode = 3, Be.MATERIAL_LineListDrawMode = 4, Be.MATERIAL_LineLoopDrawMode = 5, Be.MATERIAL_LineStripDrawMode = 6, Be.MATERIAL_TriangleStripDrawMode = 7, Be.MATERIAL_TriangleFanDrawMode = 8, Be.MATERIAL_ClockWiseSideOrientation = 0, Be.MATERIAL_CounterClockWiseSideOrientation = 1, Be.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Be.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Be.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Be.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Be.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Be.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Be.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Be.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Be.ACTION_NothingTrigger = 0, Be.ACTION_OnPickTrigger = 1, Be.ACTION_OnLeftPickTrigger = 2, Be.ACTION_OnRightPickTrigger = 3, Be.ACTION_OnCenterPickTrigger = 4, Be.ACTION_OnPickDownTrigger = 5, Be.ACTION_OnDoublePickTrigger = 6, Be.ACTION_OnPickUpTrigger = 7, Be.ACTION_OnPickOutTrigger = 16, Be.ACTION_OnLongPressTrigger = 8, Be.ACTION_OnPointerOverTrigger = 9, Be.ACTION_OnPointerOutTrigger = 10, Be.ACTION_OnEveryFrameTrigger = 11, Be.ACTION_OnIntersectionEnterTrigger = 12, Be.ACTION_OnIntersectionExitTrigger = 13, Be.ACTION_OnKeyDownTrigger = 14, Be.ACTION_OnKeyUpTrigger = 15, Be.PARTICLES_BILLBOARDMODE_Y = 2, Be.PARTICLES_BILLBOARDMODE_ALL = 7, Be.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Be.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Be.MESHES_CULLINGSTRATEGY_STANDARD = 0, Be.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Be.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Be.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Be.SCENELOADER_NO_LOGGING = 0, Be.SCENELOADER_MINIMAL_LOGGING = 1, Be.SCENELOADER_SUMMARY_LOGGING = 2, Be.SCENELOADER_DETAILED_LOGGING = 3, Be.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Be.PREPASS_POSITION_TEXTURE_TYPE = 1, Be.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Be.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Be.PREPASS_COLOR_TEXTURE_TYPE = 4, Be.PREPASS_DEPTH_TEXTURE_TYPE = 5, Be.PREPASS_NORMAL_TEXTURE_TYPE = 6, Be.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Be.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Be.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Be.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Be.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Be.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Be.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Be.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Be.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Be.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Be.BUFFER_CREATIONFLAG_READ = 1, Be.BUFFER_CREATIONFLAG_WRITE = 2, Be.BUFFER_CREATIONFLAG_READWRITE = 3, Be.BUFFER_CREATIONFLAG_UNIFORM = 4, Be.BUFFER_CREATIONFLAG_VERTEX = 8, Be.BUFFER_CREATIONFLAG_INDEX = 16, Be.BUFFER_CREATIONFLAG_STORAGE = 32, Be.BUFFER_CREATIONFLAG_INDIRECT = 64, Be.RENDERPASS_MAIN = 0, Be.INPUT_ALT_KEY = 18, Be.INPUT_CTRL_KEY = 17, Be.INPUT_META_KEY1 = 91, Be.INPUT_META_KEY2 = 92, Be.INPUT_META_KEY3 = 93, Be.INPUT_SHIFT_KEY = 16, Be.SNAPSHOTRENDERING_STANDARD = 0, Be.SNAPSHOTRENDERING_FAST = 1, Be.PERSPECTIVE_CAMERA = 0, Be.ORTHOGRAPHIC_CAMERA = 1, Be.FOVMODE_VERTICAL_FIXED = 0, Be.FOVMODE_HORIZONTAL_FIXED = 1, Be.RIG_MODE_NONE = 0, Be.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Be.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Be.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Be.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Be.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Be.RIG_MODE_VR = 20, Be.RIG_MODE_CUSTOM = 22, Be.MAX_SUPPORTED_UV_SETS = 6, Be.GL_ALPHA_EQUATION_ADD = 32774, Be.GL_ALPHA_EQUATION_MIN = 32775, Be.GL_ALPHA_EQUATION_MAX = 32776, Be.GL_ALPHA_EQUATION_SUBTRACT = 32778, Be.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Be.GL_ALPHA_FUNCTION_SRC = 768, Be.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Be.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Be.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Be.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Be.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Be.GL_ALPHA_FUNCTION_DST_COLOR = 774, Be.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Be.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Be.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Be.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Be.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Be.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Be.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Be.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Be.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Be.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Be.SnippetUrl = "https://snippet.babylonjs.com", Be.FOGMODE_NONE = 0, Be.FOGMODE_EXP = 1, Be.FOGMODE_EXP2 = 2, Be.FOGMODE_LINEAR = 3, Be.BYTE = 5120, Be.UNSIGNED_BYTE = 5121, Be.SHORT = 5122, Be.UNSIGNED_SHORT = 5123, Be.INT = 5124, Be.UNSIGNED_INT = 5125, Be.FLOAT = 5126, Be.HALF_FLOAT = 5131, Be.PositionKind = "position", Be.NormalKind = "normal", Be.TangentKind = "tangent", Be.UVKind = "uv", Be.UV2Kind = "uv2", Be.UV3Kind = "uv3", Be.UV4Kind = "uv4", Be.UV5Kind = "uv5", Be.UV6Kind = "uv6", Be.ColorKind = "color", Be.ColorInstanceKind = "instanceColor", Be.MatricesIndicesKind = "matricesIndices", Be.MatricesWeightsKind = "matricesWeights", Be.MatricesIndicesExtraKind = "matricesIndicesExtra", Be.MatricesWeightsExtraKind = "matricesWeightsExtra", Be.ANIMATIONTYPE_FLOAT = 0, Be.ANIMATIONTYPE_VECTOR3 = 1, Be.ANIMATIONTYPE_QUATERNION = 2, Be.ANIMATIONTYPE_MATRIX = 3, Be.ANIMATIONTYPE_COLOR3 = 4, Be.ANIMATIONTYPE_COLOR4 = 7, Be.ANIMATIONTYPE_VECTOR2 = 5, Be.ANIMATIONTYPE_SIZE = 6, Be.ShadowMinZ = 0, Be.ShadowMaxZ = 1e4, Be.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Be.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  55237: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(43268),
      Qe = Pe(43232);
    let Fe = (() => {
      var ee;
      let Me, Pe, Fe, ge, Ue = Ne.e,
        Ke = [];
      return ee = class extends Ue {
        constructor() {
          super(...arguments), this._position = (0, Be.m)(this, Ke), this._needProjectionMatrixCompute = !0, this._viewMatrix = Ee.e.Identity(), this._projectionMatrix = Ee.e.Identity()
        }
        _setPosition(ee) {
          this._position = ee
        }
        get position() {
          return this._position
        }
        set position(ee) {
          this._setPosition(ee)
        }
        _setDirection(ee) {
          this._direction = ee
        }
        get direction() {
          return this._direction
        }
        set direction(ee) {
          this._setDirection(ee)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(ee) {
          this._shadowMinZ = ee, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(ee) {
          this._shadowMaxZ = ee, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Ee.v.Zero()), Ee.v.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Ee.v.Zero()), Ee.v.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(ee) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(ee) {
          return this.direction = Ee.v.Normalize(ee.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const ee = Ee.v.Cross(this.direction, Qe.d.Y),
            Me = Ee.v.Cross(ee, this.direction);
          return Ee.v.RotationFromAxis(ee, Me, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = Ee.v.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(ee) {
          return !ee && this.isSynchronized() ? (this._currentRenderId = this.oW().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.tV(this.position), this._worldMatrix || (this._worldMatrix = Ee.e.Identity()), Ee.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(ee) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : ee?.minZ || 0
        }
        getDepthMaxZ(ee) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ee?.maxZ || 1e4
        }
        setShadowProjectionMatrix(ee, Me, Pe) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Me, Pe, ee) : this._setDefaultShadowProjectionMatrix(ee, Me, Pe), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(ee) {
          const Me = Ee.o.qd[0];
          let Pe = this.position;
          this.computeTransformedInformation() && (Pe = this.transformedPosition), Ee.v.NormalizeToRef(this.getShadowDirection(ee), Me), 1 === Math.abs(Ee.v.Dot(Me, Ee.v.Up())) && (Me.z = 1e-13);
          const Be = Ee.o.qd[1];
          return Pe.addToRef(Me, Be), Ee.e.LookAtLHToRef(Pe, Be, Ee.v.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(ee, Me) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, ee ?? this._viewMatrix, Me ?? []), this._projectionMatrix
        }
      }, (() => {
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ue[Symbol.metadata] ?? null) : void 0;
        Me = [(0, fe.H)()], Pe = [(0, fe.H)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], (0, Be.j)(ee, null, Me, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: ee => "position" in ee,
            get: ee => ee.position
          },
          metadata: Ee
        }, null, Ke), (0, Be.j)(ee, null, Pe, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ee => "direction" in ee,
            get: ee => ee.direction
          },
          metadata: Ee
        }, null, Ke), (0, Be.j)(ee, null, Fe, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "shadowMinZ" in ee,
            get: ee => ee.shadowMinZ
          },
          metadata: Ee
        }, null, Ke), (0, Be.j)(ee, null, ge, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "shadowMaxZ" in ee,
            get: ee => ee.shadowMaxZ
          },
          metadata: Ee
        }, null, Ke), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee
    })()
  },
  55256: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(43489);
    class fe extends Be.d {
      constructor(ee, Me, Pe, fe, Ee) {
        let Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Ue = arguments.length > 9 ? arguments[9] : void 0,
          Ke = arguments.length > 10 ? arguments[10] : void 0,
          ke = arguments.length > 11 ? arguments[11] : void 0,
          ie = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Ee, !Ne, Qe, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Ue), this.format = fe, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== ge || (Fe = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== ge || (Fe = 1), this._texture = this._engine.createRawTexture(ee, Me, Pe, fe, Ne, Qe, Fe, null, ge, Ue ?? 0, Ke ?? !1, ie), this.wrapU = Be.d.CLAMP_ADDRESSMODE, this.wrapV = Be.d.CLAMP_ADDRESSMODE, this._waitingForData = !!ke && !ee)
      }
      update(ee) {
        this.updateMipLevel(ee, 0)
      }
      updateMipLevel(ee, Me) {
        this._getEngine().updateRawTexture(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Me), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const ee = new fe(null, this.getSize().width, this.getSize().height, this.format, this.oW(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return ee._texture = this._texture, this._texture.incrementReferences(), ee
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(ee, Me, Pe, Be) {
        return new fe(ee, Me, Pe, 1, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(ee, Me, Pe, Be) {
        return new fe(ee, Me, Pe, 2, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(ee, Me, Pe, Be) {
        return new fe(ee, Me, Pe, 0, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(ee, Me, Pe, Be) {
        return new fe(ee, Me, Pe, 4, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(ee, Me, Pe, Be) {
        return new fe(ee, Me, Pe, 5, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(ee, Me, Pe, Be) {
        return new fe(ee, Me, Pe, 5, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(ee, Me, Pe, Ee) {
        let Ne = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Be.d.TRILINEAR_SAMPLINGMODE;
        return new fe(ee, Me, Pe, 6, Ee, Ne, Qe, Fe, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(ee, Me, Pe, Ee) {
        let Ne = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Be.d.TRILINEAR_SAMPLINGMODE;
        return new fe(ee, Me, Pe, 6, Ee, Ne, Qe, Fe, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  55300: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be.c
    });
    var Be = Pe(43445);
    (0, Be.d)()
  },
  55242: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.c
    });
    var Be = Pe(43465);
    (0, Be.e)()
  },
  43465: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      e: () => me
    });
    var Be, fe, Ee = Pe(39674),
      Ne = Pe(43146),
      Qe = Pe(43411),
      Fe = Pe(43473),
      ge = Pe(43297),
      Ue = Pe(43480),
      Ke = Pe(42895);
    class ke extends Qe.c {
      _isShaderMaterial(ee) {
        return !!ee && "ShaderMaterial" === ee.getClassName()
      }
      constructor(ee) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Be = arguments.length > 5 ? arguments[5] : void 0,
          fe = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 ? arguments[7] : void 0;
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Me, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Be, this.useVertexAlpha = fe, this.color = new Ee.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Me && (this.color = Me.color.clone(), this.alpha = Me.alpha, this.useVertexColor = Me.useVertexColor, this.useVertexAlpha = Me.useVertexAlpha), this.intersectionThreshold = .1;
        const Fe = {
          attributes: [Ne.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Fe.defines.push("#define VERTEXALPHA") : Fe.needAlphaBlending = !1, this.useVertexColor ? (Fe.defines.push("#define VERTEXCOLOR"), Fe.attributes.push(Ne.k.ColorKind)) : (Fe.uniforms.push("color"), this._color4 = new Ee.c), Qe) this.material = Qe;
        else {
          this.oW().xd().isWebGPU && !ke.ForceGLSL && (this._shaderLanguage = 1), Fe.shaderLanguage = this._shaderLanguage, Fe.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Pe.e(678).then((() => Pe(56266))), Pe.e(684).then((() => Pe(56271)))]) : await Promise.all([Pe.e(660).then((() => Pe(56274))), Pe.e(666).then((() => Pe(56282)))])
          };
          const ee = new Ue.l("colorShader", this.oW(), "color", Fe, !1);
          ee.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ee)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ee) {
        const Me = this.material;
        if (Me === ee) return;
        const Pe = Me && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ee), Pe && Me?.dispose()
      }
      _setInternalMaterial(ee) {
        this._setMaterial(ee), this.material && (this.material.fillMode = ge.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ee) {}
      _bind(ee, Me) {
        if (!this._geometry) return this;
        const Pe = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Me, Pe) : this._geometry._bind(Me, Pe, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ee,
            g: Me,
            b: Pe
          } = this.color;
          this._color4.set(ee, Me, Pe, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ee, Me, Pe) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Be = this.oW().xd();
        return this._unIndexed ? Be.drawArraysType(ge.b.LineListDrawMode, ee.verticesStart, ee.verticesCount, Pe) : Be.drawElementsType(ge.b.LineListDrawMode, ee.indexStart, ee.indexCount, Pe), this
      }
      dispose(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Me) && this.material?.dispose(!1, !1, !0), super.dispose(ee)
      }
      clone(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (Me && void 0 === Me._addToSceneRootNodes) {
          const Pe = Me;
          return Pe.source = this, new ke(ee, this.oW(), Pe.parent, Pe.source, Pe.doNotCloneChildren)
        }
        return new ke(ee, this.oW(), Me, this, Pe)
      }
      createInstance(ee) {
        const Me = new ie(ee, this);
        if (this.VY) {
          Me.VY = {};
          for (const ee in this.VY) Me.VY[ee] = this.VY[ee]
        }
        return Me
      }
      serialize(ee) {
        super.serialize(ee), ee.color = this.color.GEe(), ee.alpha = this.alpha
      }
      static Parse(ee, Me) {
        const Pe = new ke(ee.name, Me);
        return Pe.color = Ee.b.FromArray(ee.color), Pe.alpha = ee.alpha, Pe
      }
    }
    ke.ForceGLSL = !1;
    class ie extends Fe.d {
      constructor(ee, Me) {
        super(ee, Me), this.intersectionThreshold = Me.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let de = !1;

    function me() {
      de || (de = !0, Qe.c._LinesMeshParser = (ee, Me) => ke.Parse(ee, Me))
    }(Be = ke.prototype).enableEdgesRendering ?? (Be.enableEdgesRendering = (0, Ke.g)("LinesMesh", "enableEdgesRendering")), (fe = ie.prototype).enableEdgesRendering ?? (fe.enableEdgesRendering = (0, Ke.g)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);