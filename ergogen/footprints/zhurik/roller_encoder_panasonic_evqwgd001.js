/*
Copyright (c) 2026 zhurik

SPDX-License-Identifier: MIT

Description:
  Reversible Panasonic EVQWGD001 roller encoder footprint.

Source:
  Converted from mods/RollerEncoder_Panasonic_EVQWGD001.kicad_mod
*/

module.exports = {
  params: {
    designator: 'RE',
    side: 'F',
    reversible: false,
    include_silkscreen: true,
    encoder_3dmodel_filename: '',
    encoder_3dmodel_xyz_offset: [8.3, -7, 0],
    encoder_3dmodel_xyz_rotation: [-90, 0, -90],
    encoder_3dmodel_xyz_scale: [1, 1, 1],
    S1: { type: 'net', value: '' },
    S2: { type: 'net', value: '' },
    A: { type: 'net', value: '' },
    B: { type: 'net', value: '' },
    C: { type: 'net', value: '' },
    D: { type: 'net', value: '' },
  },

  body: p => {
    const silk = side => `
    (fp_line (start -8.5 5.5) (end -8.5 7.5) (layer "${side}.SilkS") (stroke (width 0.2) (type solid)))
    (fp_line (start 6.9 -6.5) (end -4 -6.5) (layer "${side}.SilkS") (stroke (width 0.2) (type solid)))
    (fp_line (start -7.9 -6.5) (end -8.5 -6.5) (layer "${side}.SilkS") (stroke (width 0.2) (type solid)))
    (fp_line (start -8.5 -6.5) (end -8.5 -4.5) (layer "${side}.SilkS") (stroke (width 0.2) (type solid)))
    (fp_line (start -8.5 7.5) (end 6.9 7.5) (layer "${side}.SilkS") (stroke (width 0.2) (type solid)))
    (fp_text user "%R" (at -2.4 -7.3) (layer "${side}.SilkS")
      (effects (font (size 0.8 0.8) (thickness 0.2))${side === 'B' ? ' (justify mirror)' : ''})
    )
    `

    const mechanical = `
    (fp_line (start -8.4 -6.4) (end 8.4 -6.4) (layer "Dwgs.User") (stroke (width 0.12) (type solid)))
    (fp_line (start 8.4 -6.4) (end 8.4 7.4) (layer "Dwgs.User") (stroke (width 0.12) (type solid)))
    (fp_line (start 8.4 7.4) (end -8.4 7.4) (layer "Dwgs.User") (stroke (width 0.12) (type solid)))
    (fp_line (start -8.4 7.4) (end -8.4 -6.4) (layer "Dwgs.User") (stroke (width 0.12) (type solid)))
    `

    const edge_cuts = `
    (fp_line (start 9.8 7.3) (end 9.8 -6.3) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_line (start 7.4 -6.3) (end 7.4 7.3) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_line (start 9.5 -6.6) (end 7.7 -6.6) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_line (start 7.7 7.6) (end 9.5 7.6) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_arc (start 7.4 7.3) (mid 7.487868 7.512132) (end 7.7 7.6) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_arc (start 9.5 7.6) (mid 9.712132 7.512132) (end 9.8 7.3) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_arc (start 7.7 -6.6) (mid 7.487868 -6.512132) (end 7.4 -6.3) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    (fp_arc (start 9.8 -6.3) (mid 9.712132 -6.512132) (end 9.5 -6.6) (layer "Edge.Cuts") (stroke (width 0.05) (type solid)))
    `

    const pads = `
    (pad "S1" thru_hole circle (at -6.85 -6.2 ${p.r}) (size 1.6 1.6) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.S1})
    (pad "S2" thru_hole circle (at -5 -6.2 ${p.r}) (size 1.6 1.6) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.S2})
    (pad "A" thru_hole circle (at -5.625 -3.81 ${p.r}) (size 1.6 1.6) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.A})
    (pad "B" thru_hole circle (at -5.625 -1.27 ${p.r}) (size 1.6 1.6) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.B})
    (pad "C" thru_hole circle (at -5.625 1.27 ${p.r}) (size 1.6 1.6) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.C})
    (pad "D" thru_hole circle (at -5.625 3.81 ${p.r}) (size 1.6 1.6) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.D})
    (pad "" np_thru_hole circle (at -5.625 6.3 ${p.r}) (size 1.5 1.5) (drill 1.5) (layers "*.Cu" "*.Mask"))
    `

    const model = `
    (model ${p.encoder_3dmodel_filename}
      (offset (xyz ${p.encoder_3dmodel_xyz_offset[0]} ${p.encoder_3dmodel_xyz_offset[1]} ${p.encoder_3dmodel_xyz_offset[2]}))
      (scale (xyz ${p.encoder_3dmodel_xyz_scale[0]} ${p.encoder_3dmodel_xyz_scale[1]} ${p.encoder_3dmodel_xyz_scale[2]}))
      (rotate (xyz ${p.encoder_3dmodel_xyz_rotation[0]} ${p.encoder_3dmodel_xyz_rotation[1]} ${p.encoder_3dmodel_xyz_rotation[2]}))
    )
    `

    const sides = p.reversible ? ['F', 'B'] : [p.side]

    let final = `
  (footprint "zhurik:roller_encoder_panasonic_evqwgd001"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at 0 0)
      (layer "${p.side}.${p.include_silkscreen ? 'SilkS' : 'Fab'}")
      ${p.ref_hide}
      (effects (font (size 1 1) (thickness 0.15))${p.side === 'B' ? ' (justify mirror)' : ''})
    )
    (property "Value" "roller_encoder_panasonic_evqwgd001"
      (at -0.1 9)
      (layer "${p.side}.Fab")
      (effects (font (size 1 1) (thickness 0.15))${p.side === 'B' ? ' (justify mirror)' : ''})
    )
    (attr through_hole)
    ${mechanical}
    ${edge_cuts}
    ${pads}
    `

    if (p.include_silkscreen) {
      sides.forEach(side => {
        final += silk(side)
      })
    }

    if (p.encoder_3dmodel_filename) {
      final += model
    }

    final += `\n  )\n`
    return final
  },
}
