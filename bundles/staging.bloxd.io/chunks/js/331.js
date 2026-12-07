export const id = 331;
export const ids = [331];
export const modules = {
  57216: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    class Yb {}
    Yb.AUTOSAMPLERSUFFIX = "Sampler", Yb.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Yb.ALPHA_DISABLE = 0, Yb.ALPHA_ADD = 1, Yb.ALPHA_COMBINE = 2, Yb.ALPHA_SUBTRACT = 3, Yb.ALPHA_MULTIPLY = 4, Yb.ALPHA_MAXIMIZED = 5, Yb.ALPHA_ONEONE = 6, Yb.ALPHA_PREMULTIPLIED = 7, Yb.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Yb.ALPHA_INTERPOLATE = 9, Yb.ALPHA_SCREENMODE = 10, Yb.ALPHA_ONEONE_ONEONE = 11, Yb.ALPHA_ALPHATOCOLOR = 12, Yb.ALPHA_REVERSEONEMINUS = 13, Yb.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Yb.ALPHA_ONEONE_ONEZERO = 15, Yb.ALPHA_EXCLUSION = 16, Yb.ALPHA_LAYER_ACCUMULATE = 17, Yb.ALPHA_MIN = 18, Yb.ALPHA_MAX = 19, Yb.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Yb.ALPHA_REPLACE_COLOR = 21, Yb.ALPHA_EQUATION_ADD = 0, Yb.ALPHA_EQUATION_SUBSTRACT = 1, Yb.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Yb.ALPHA_EQUATION_MAX = 3, Yb.ALPHA_EQUATION_MIN = 4, Yb.ALPHA_EQUATION_DARKEN = 5, Yb.DELAYLOADSTATE_NONE = 0, Yb.DELAYLOADSTATE_LOADED = 1, Yb.DELAYLOADSTATE_LOADING = 2, Yb.DELAYLOADSTATE_NOTLOADED = 4, Yb.NEVER = 512, Yb.ALWAYS = 519, Yb.LESS = 513, Yb.EQUAL = 514, Yb.LEQUAL = 515, Yb.GREATER = 516, Yb.GEQUAL = 518, Yb.NOTEQUAL = 517, Yb.KEEP = 7680, Yb.ZERO = 0, Yb.REPLACE = 7681, Yb.INCR = 7682, Yb.DECR = 7683, Yb.INVERT = 5386, Yb.INCR_WRAP = 34055, Yb.DECR_WRAP = 34056, Yb.TEXTURE_CLAMP_ADDRESSMODE = 0, Yb.TEXTURE_WRAP_ADDRESSMODE = 1, Yb.TEXTURE_MIRROR_ADDRESSMODE = 2, Yb.TEXTURE_REPETITION_NONE = 0, Yb.TEXTURE_REPETITION_NOISE_BLEND = 1, Yb.TEXTURE_REPETITION_HEX_TILING = 2, Yb.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Yb.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Yb.TEXTURE_CREATIONFLAG_STORAGE = 1, Yb.TEXTUREFORMAT_ALPHA = 0, Yb.TEXTUREFORMAT_LUMINANCE = 1, Yb.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Yb.TEXTUREFORMAT_RGB = 4, Yb.TEXTUREFORMAT_RGBA = 5, Yb.TEXTUREFORMAT_RED = 6, Yb.TEXTUREFORMAT_R = 6, Yb.TEXTUREFORMAT_R16_UNORM = 33322, Yb.TEXTUREFORMAT_RG16_UNORM = 33324, Yb.TEXTUREFORMAT_RGB16_UNORM = 32852, Yb.TEXTUREFORMAT_RGBA16_UNORM = 32859, Yb.TEXTUREFORMAT_R16_SNORM = 36760, Yb.TEXTUREFORMAT_RG16_SNORM = 36761, Yb.TEXTUREFORMAT_RGB16_SNORM = 36762, Yb.TEXTUREFORMAT_RGBA16_SNORM = 36763, Yb.TEXTUREFORMAT_RG = 7, Yb.TEXTUREFORMAT_RED_INTEGER = 8, Yb.TEXTUREFORMAT_R_INTEGER = 8, Yb.TEXTUREFORMAT_RG_INTEGER = 9, Yb.TEXTUREFORMAT_RGB_INTEGER = 10, Yb.TEXTUREFORMAT_RGBA_INTEGER = 11, Yb.TEXTUREFORMAT_BGRA = 12, Yb.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Yb.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Yb.TEXTUREFORMAT_DEPTH16 = 15, Yb.TEXTUREFORMAT_DEPTH24 = 16, Yb.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Yb.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Yb.TEXTUREFORMAT_STENCIL8 = 19, Yb.TEXTUREFORMAT_UNDEFINED = 4294967295, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Yb.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Yb.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Yb.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Yb.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Yb.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Yb.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Yb.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Yb.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Yb.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Yb.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Yb.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Yb.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Yb.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Yb.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Yb.TEXTURETYPE_UNSIGNED_BYTE = 0, Yb.TEXTURETYPE_UNSIGNED_INT = 0, Yb.TEXTURETYPE_FLOAT = 1, Yb.TEXTURETYPE_HALF_FLOAT = 2, Yb.TEXTURETYPE_BYTE = 3, Yb.TEXTURETYPE_SHORT = 4, Yb.TEXTURETYPE_UNSIGNED_SHORT = 5, Yb.TEXTURETYPE_INT = 6, Yb.TEXTURETYPE_UNSIGNED_INTEGER = 7, Yb.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Yb.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Yb.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Yb.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Yb.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Yb.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Yb.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Yb.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Yb.TEXTURETYPE_UNDEFINED = 16, Yb.TEXTURE_2D = 3553, Yb.TEXTURE_2D_ARRAY = 35866, Yb.TEXTURE_CUBE_MAP = 34067, Yb.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Yb.TEXTURE_3D = 32879, Yb.TEXTURE_NEAREST_SAMPLINGMODE = 1, Yb.TEXTURE_NEAREST_NEAREST = 1, Yb.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Yb.TEXTURE_LINEAR_LINEAR = 2, Yb.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Yb.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Yb.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Yb.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Yb.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Yb.TEXTURE_NEAREST_LINEAR = 7, Yb.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Yb.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Yb.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Yb.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Yb.TEXTURE_LINEAR_NEAREST = 12, Yb.TEXTURE_EXPLICIT_MODE = 0, Yb.TEXTURE_SPHERICAL_MODE = 1, Yb.TEXTURE_PLANAR_MODE = 2, Yb.TEXTURE_CUBIC_MODE = 3, Yb.TEXTURE_PROJECTION_MODE = 4, Yb.TEXTURE_SKYBOX_MODE = 5, Yb.TEXTURE_INVCUBIC_MODE = 6, Yb.TEXTURE_EQUIRECTANGULAR_MODE = 7, Yb.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Yb.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Yb.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Yb.TEXTURE_FILTERING_QUALITY_HIGH = 64, Yb.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Yb.TEXTURE_FILTERING_QUALITY_LOW = 8, Yb.SCALEMODE_FLOOR = 1, Yb.SCALEMODE_NEAREST = 2, Yb.SCALEMODE_CEILING = 3, Yb.MATERIAL_TextureDirtyFlag = 1, Yb.MATERIAL_LightDirtyFlag = 2, Yb.MATERIAL_FresnelDirtyFlag = 4, Yb.MATERIAL_AttributesDirtyFlag = 8, Yb.MATERIAL_MiscDirtyFlag = 16, Yb.MATERIAL_PrePassDirtyFlag = 32, Yb.MATERIAL_ImageProcessingDirtyFlag = 64, Yb.MATERIAL_AllDirtyFlag = 127, Yb.MATERIAL_TriangleFillMode = 0, Yb.MATERIAL_WireFrameFillMode = 1, Yb.MATERIAL_PointFillMode = 2, Yb.MATERIAL_PointListDrawMode = 3, Yb.MATERIAL_LineListDrawMode = 4, Yb.MATERIAL_LineLoopDrawMode = 5, Yb.MATERIAL_LineStripDrawMode = 6, Yb.MATERIAL_TriangleStripDrawMode = 7, Yb.MATERIAL_TriangleFanDrawMode = 8, Yb.MATERIAL_ClockWiseSideOrientation = 0, Yb.MATERIAL_CounterClockWiseSideOrientation = 1, Yb.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Yb.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Yb.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Yb.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Yb.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Yb.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Yb.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Yb.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Yb.ACTION_NothingTrigger = 0, Yb.ACTION_OnPickTrigger = 1, Yb.ACTION_OnLeftPickTrigger = 2, Yb.ACTION_OnRightPickTrigger = 3, Yb.ACTION_OnCenterPickTrigger = 4, Yb.ACTION_OnPickDownTrigger = 5, Yb.ACTION_OnDoublePickTrigger = 6, Yb.ACTION_OnPickUpTrigger = 7, Yb.ACTION_OnPickOutTrigger = 16, Yb.ACTION_OnLongPressTrigger = 8, Yb.ACTION_OnPointerOverTrigger = 9, Yb.ACTION_OnPointerOutTrigger = 10, Yb.ACTION_OnEveryFrameTrigger = 11, Yb.ACTION_OnIntersectionEnterTrigger = 12, Yb.ACTION_OnIntersectionExitTrigger = 13, Yb.ACTION_OnKeyDownTrigger = 14, Yb.ACTION_OnKeyUpTrigger = 15, Yb.PARTICLES_BILLBOARDMODE_Y = 2, Yb.PARTICLES_BILLBOARDMODE_ALL = 7, Yb.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Yb.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Yb.MESHES_CULLINGSTRATEGY_STANDARD = 0, Yb.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Yb.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Yb.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Yb.SCENELOADER_NO_LOGGING = 0, Yb.SCENELOADER_MINIMAL_LOGGING = 1, Yb.SCENELOADER_SUMMARY_LOGGING = 2, Yb.SCENELOADER_DETAILED_LOGGING = 3, Yb.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Yb.PREPASS_POSITION_TEXTURE_TYPE = 1, Yb.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Yb.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Yb.PREPASS_COLOR_TEXTURE_TYPE = 4, Yb.PREPASS_DEPTH_TEXTURE_TYPE = 5, Yb.PREPASS_NORMAL_TEXTURE_TYPE = 6, Yb.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Yb.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Yb.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Yb.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Yb.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Yb.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Yb.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Yb.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Yb.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Yb.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Yb.BUFFER_CREATIONFLAG_READ = 1, Yb.BUFFER_CREATIONFLAG_WRITE = 2, Yb.BUFFER_CREATIONFLAG_READWRITE = 3, Yb.BUFFER_CREATIONFLAG_UNIFORM = 4, Yb.BUFFER_CREATIONFLAG_VERTEX = 8, Yb.BUFFER_CREATIONFLAG_INDEX = 16, Yb.BUFFER_CREATIONFLAG_STORAGE = 32, Yb.BUFFER_CREATIONFLAG_INDIRECT = 64, Yb.RENDERPASS_MAIN = 0, Yb.INPUT_ALT_KEY = 18, Yb.INPUT_CTRL_KEY = 17, Yb.INPUT_META_KEY1 = 91, Yb.INPUT_META_KEY2 = 92, Yb.INPUT_META_KEY3 = 93, Yb.INPUT_SHIFT_KEY = 16, Yb.SNAPSHOTRENDERING_STANDARD = 0, Yb.SNAPSHOTRENDERING_FAST = 1, Yb.PERSPECTIVE_CAMERA = 0, Yb.ORTHOGRAPHIC_CAMERA = 1, Yb.FOVMODE_VERTICAL_FIXED = 0, Yb.FOVMODE_HORIZONTAL_FIXED = 1, Yb.RIG_MODE_NONE = 0, Yb.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Yb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Yb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Yb.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Yb.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Yb.RIG_MODE_VR = 20, Yb.RIG_MODE_CUSTOM = 22, Yb.MAX_SUPPORTED_UV_SETS = 6, Yb.GL_ALPHA_EQUATION_ADD = 32774, Yb.GL_ALPHA_EQUATION_MIN = 32775, Yb.GL_ALPHA_EQUATION_MAX = 32776, Yb.GL_ALPHA_EQUATION_SUBTRACT = 32778, Yb.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Yb.GL_ALPHA_FUNCTION_SRC = 768, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Yb.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Yb.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Yb.GL_ALPHA_FUNCTION_DST_COLOR = 774, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Yb.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Yb.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Yb.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Yb.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Yb.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Yb.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Yb.SnippetUrl = "https://snippet.babylonjs.com", Yb.FOGMODE_NONE = 0, Yb.FOGMODE_EXP = 1, Yb.FOGMODE_EXP2 = 2, Yb.FOGMODE_LINEAR = 3, Yb.BYTE = 5120, Yb.UNSIGNED_BYTE = 5121, Yb.SHORT = 5122, Yb.UNSIGNED_SHORT = 5123, Yb.INT = 5124, Yb.UNSIGNED_INT = 5125, Yb.FLOAT = 5126, Yb.HALF_FLOAT = 5131, Yb.PositionKind = "position", Yb.NormalKind = "normal", Yb.TangentKind = "tangent", Yb.UVKind = "uv", Yb.UV2Kind = "uv2", Yb.UV3Kind = "uv3", Yb.UV4Kind = "uv4", Yb.UV5Kind = "uv5", Yb.UV6Kind = "uv6", Yb.ColorKind = "color", Yb.ColorInstanceKind = "instanceColor", Yb.MatricesIndicesKind = "matricesIndices", Yb.MatricesWeightsKind = "matricesWeights", Yb.MatricesIndicesExtraKind = "matricesIndicesExtra", Yb.MatricesWeightsExtraKind = "matricesWeightsExtra", Yb.ANIMATIONTYPE_FLOAT = 0, Yb.ANIMATIONTYPE_VECTOR3 = 1, Yb.ANIMATIONTYPE_QUATERNION = 2, Yb.ANIMATIONTYPE_MATRIX = 3, Yb.ANIMATIONTYPE_COLOR3 = 4, Yb.ANIMATIONTYPE_COLOR4 = 7, Yb.ANIMATIONTYPE_VECTOR2 = 5, Yb.ANIMATIONTYPE_SIZE = 6, Yb.ShadowMinZ = 0, Yb.ShadowMaxZ = 1e4, Yb.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Yb.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  57200: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(44450),
      rb = Qb(44421);
    let fb = (() => {
      var bb;
      let Lb, Qb, fb, mb, Ab = Sb.e,
        Fb = [];
      return bb = class extends Ab {
        constructor() {
          super(...arguments), this._position = (0, Yb.l)(this, Fb), this._needProjectionMatrixCompute = !0, this._viewMatrix = Hb.c.Identity(), this._projectionMatrix = Hb.c.Identity()
        }
        _setPosition(bb) {
          this._position = bb
        }
        get position() {
          return this._position
        }
        set position(bb) {
          this._setPosition(bb)
        }
        _setDirection(bb) {
          this._direction = bb
        }
        get direction() {
          return this._direction
        }
        set direction(bb) {
          this._setDirection(bb)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(bb) {
          this._shadowMinZ = bb, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(bb) {
          this._shadowMaxZ = bb, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Hb.l.Zero()), Hb.l.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Hb.l.Zero()), Hb.l.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(bb) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(bb) {
          return this.direction = Hb.l.Normalize(bb.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const bb = Hb.l.Cross(this.direction, rb.c.Y),
            Lb = Hb.l.Cross(bb, this.direction);
          return Hb.l.RotationFromAxis(bb, Lb, this.direction)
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
          super._initCache(), this._cache.position = Hb.l.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(bb) {
          return !bb && this.isSynchronized() ? (this._currentRenderId = this.N_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.qD(this.position), this._worldMatrix || (this._worldMatrix = Hb.c.Identity()), Hb.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(bb) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : bb?.minZ || 0
        }
        getDepthMaxZ(bb) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : bb?.maxZ || 1e4
        }
        setShadowProjectionMatrix(bb, Lb, Qb) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Lb, Qb, bb) : this._setDefaultShadowProjectionMatrix(bb, Lb, Qb), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(bb) {
          const Lb = Hb.h.jG[0];
          let Qb = this.position;
          this.computeTransformedInformation() && (Qb = this.transformedPosition), Hb.l.NormalizeToRef(this.getShadowDirection(bb), Lb), 1 === Math.abs(Hb.l.Dot(Lb, Hb.l.Up())) && (Lb.z = 1e-13);
          const Yb = Hb.h.jG[1];
          return Qb.addToRef(Lb, Yb), Hb.c.LookAtLHToRef(Qb, Yb, Hb.l.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(bb, Lb) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, bb ?? this._viewMatrix, Lb ?? []), this._projectionMatrix
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ab[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, Vb.A)()], Qb = [(0, Vb.A)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Lb, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: bb => "position" in bb,
            get: bb => bb.position
          },
          metadata: Hb
        }, null, Fb), (0, Yb.i)(bb, null, Qb, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: bb => "direction" in bb,
            get: bb => bb.direction
          },
          metadata: Hb
        }, null, Fb), (0, Yb.i)(bb, null, fb, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "shadowMinZ" in bb,
            get: bb => bb.shadowMinZ
          },
          metadata: Hb
        }, null, Fb), (0, Yb.i)(bb, null, mb, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "shadowMaxZ" in bb,
            get: bb => bb.shadowMaxZ
          },
          metadata: Hb
        }, null, Fb), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb
    })()
  },
  57213: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(44671);
    class Vb extends Yb.f {
      constructor(bb, Lb, Qb, Vb, Hb) {
        let Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Ab = arguments.length > 9 ? arguments[9] : void 0,
          Fb = arguments.length > 10 ? arguments[10] : void 0,
          wb = arguments.length > 11 ? arguments[11] : void 0,
          Xb = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Hb, !Sb, rb, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Ab), this.format = Vb, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== mb || (fb = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== mb || (fb = 1), this._texture = this._engine.createRawTexture(bb, Lb, Qb, Vb, Sb, rb, fb, null, mb, Ab ?? 0, Fb ?? !1, Xb), this.wrapU = Yb.f.CLAMP_ADDRESSMODE, this.wrapV = Yb.f.CLAMP_ADDRESSMODE, this._waitingForData = !!wb && !bb)
      }
      update(bb) {
        this.updateMipLevel(bb, 0)
      }
      updateMipLevel(bb, Lb) {
        this._getEngine().updateRawTexture(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Lb), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const bb = new Vb(null, this.getSize().width, this.getSize().height, this.format, this.N_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return bb._texture = this._texture, this._texture.incrementReferences(), bb
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(bb, Lb, Qb, Yb) {
        return new Vb(bb, Lb, Qb, 1, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(bb, Lb, Qb, Yb) {
        return new Vb(bb, Lb, Qb, 2, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(bb, Lb, Qb, Yb) {
        return new Vb(bb, Lb, Qb, 0, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(bb, Lb, Qb, Yb) {
        return new Vb(bb, Lb, Qb, 4, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(bb, Lb, Qb, Yb) {
        return new Vb(bb, Lb, Qb, 5, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(bb, Lb, Qb, Yb) {
        return new Vb(bb, Lb, Qb, 5, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(bb, Lb, Qb, Hb) {
        let Sb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yb.f.TRILINEAR_SAMPLINGMODE;
        return new Vb(bb, Lb, Qb, 6, Hb, Sb, rb, fb, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(bb, Lb, Qb, Hb) {
        let Sb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yb.f.TRILINEAR_SAMPLINGMODE;
        return new Vb(bb, Lb, Qb, 6, Hb, Sb, rb, fb, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  57256: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.d
    });
    var Yb = Qb(44630);
    (0, Yb.h)()
  },
  57208: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb.d
    });
    var Yb = Qb(44655);
    (0, Yb.e)()
  },
  44655: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb,
      e: () => Tb
    });
    var Yb, Vb, Hb = Qb(40749),
      Sb = Qb(44337),
      rb = Qb(44600),
      fb = Qb(44661),
      mb = Qb(44475),
      Ab = Qb(44663),
      Fb = Qb(44066);
    class wb extends rb.b {
      _isShaderMaterial(bb) {
        return !!bb && "ShaderMaterial" === bb.getClassName()
      }
      constructor(bb) {
        let Lb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Yb = arguments.length > 5 ? arguments[5] : void 0,
          Vb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 ? arguments[7] : void 0;
        super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lb, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Yb, this.useVertexAlpha = Vb, this.color = new Hb.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Lb && (this.color = Lb.color.clone(), this.alpha = Lb.alpha, this.useVertexColor = Lb.useVertexColor, this.useVertexAlpha = Lb.useVertexAlpha), this.intersectionThreshold = .1;
        const fb = {
          attributes: [Sb.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? fb.defines.push("#define VERTEXALPHA") : fb.needAlphaBlending = !1, this.useVertexColor ? (fb.defines.push("#define VERTEXCOLOR"), fb.attributes.push(Sb.j.ColorKind)) : (fb.uniforms.push("color"), this._color4 = new Hb.e), rb) this.material = rb;
        else {
          this.N_().MG().isWebGPU && !wb.ForceGLSL && (this._shaderLanguage = 1), fb.shaderLanguage = this._shaderLanguage, fb.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Qb.e(704).then((() => Qb(58144))), Qb.e(710).then((() => Qb(58149)))]) : await Promise.all([Qb.e(686).then((() => Qb(58156))), Qb.e(692).then((() => Qb(58164)))])
          };
          const bb = new Ab.n("colorShader", this.N_(), "color", fb, !1);
          bb.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(bb)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(bb) {
        const Lb = this.material;
        if (Lb === bb) return;
        const Qb = Lb && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(bb), Qb && Lb?.dispose()
      }
      _setInternalMaterial(bb) {
        this._setMaterial(bb), this.material && (this.material.fillMode = mb.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(bb) {}
      _bind(bb, Lb) {
        if (!this._geometry) return this;
        const Qb = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lb, Qb) : this._geometry._bind(Lb, Qb, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: bb,
            g: Lb,
            b: Qb
          } = this.color;
          this._color4.set(bb, Lb, Qb, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(bb, Lb, Qb) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Yb = this.N_().MG();
        return this._unIndexed ? Yb.drawArraysType(mb.c.LineListDrawMode, bb.verticesStart, bb.verticesCount, Qb) : Yb.drawElementsType(mb.c.LineListDrawMode, bb.indexStart, bb.indexCount, Qb), this
      }
      dispose(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lb) && this.material?.dispose(!1, !1, !0), super.dispose(bb)
      }
      clone(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (Lb && void 0 === Lb._addToSceneRootNodes) {
          const Qb = Lb;
          return Qb.source = this, new wb(bb, this.N_(), Qb.parent, Qb.source, Qb.doNotCloneChildren)
        }
        return new wb(bb, this.N_(), Lb, this, Qb)
      }
      createInstance(bb) {
        const Lb = new Xb(bb, this);
        if (this.o9) {
          Lb.o9 = {};
          for (const bb in this.o9) Lb.o9[bb] = this.o9[bb]
        }
        return Lb
      }
      serialize(bb) {
        super.serialize(bb), bb.color = this.color.hrb(), bb.alpha = this.alpha
      }
      static Parse(bb, Lb) {
        const Qb = new wb(bb.name, Lb);
        return Qb.color = Hb.c.FromArray(bb.color), Qb.alpha = bb.alpha, Qb
      }
    }
    wb.ForceGLSL = !1;
    class Xb extends fb.e {
      constructor(bb, Lb) {
        super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Gb = !1;

    function Tb() {
      Gb || (Gb = !0, rb.b._LinesMeshParser = (bb, Lb) => wb.Parse(bb, Lb))
    }(Yb = wb.prototype).enableEdgesRendering ?? (Yb.enableEdgesRendering = (0, Fb.e)("LinesMesh", "enableEdgesRendering")), (Vb = Xb.prototype).enableEdgesRendering ?? (Vb.enableEdgesRendering = (0, Fb.e)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);