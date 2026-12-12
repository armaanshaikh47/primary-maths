(() => {
  const gens = [
    () => { const a = M.ri(25, 155); if (Math.abs(a - 90) < 8) return gens[0]();
      return M.q({ text: `${M.angle([0, a, 180], [[0, a, a + '°'], [a, 180, 'x']])}<br>The angles are on a straight line. Find x.`, ans: 180 - a, ph: '125', hint: 'Angles on a straight line add up to 180°.',
        wrong: [[360 - a, 'A straight line is 180°, not 360°. (360° is a full turn.)'], [90 - a, 'Use 180° for a straight line, not 90°.']], steps: [`180° − ${a}° = ${180 - a}°.`] }); },
    () => { const a = M.ri(60, 140), b = M.ri(50, 140); if (a + b > 300) return gens[1]();
      return M.q({ text: `${M.angle([0, a, a + b], [[0, a, a + '°'], [a, a + b, b + '°'], [a + b, 360, 'x']])}<br>The angles are around a point. Find x.`, ans: 360 - a - b, ph: '140', hint: 'Angles around a point add up to 360°.',
        wrong: [[180 - a - b, 'Around a point is a full turn: 360°, not 180°.']], steps: [`${a}° + ${b}° = ${a + b}°.`, `360° − ${a + b}° = ${360 - a - b}°.`] }); },
    () => { const a = M.ri(30, 100), b = M.ri(25, 150 - a);
      return M.q({ text: `A triangle has angles of ${a}° and ${b}°. What is the third angle?`, ans: 180 - a - b, ph: '65', hint: 'The angles in a triangle add up to 180°.',
        wrong: [[360 - a - b, 'Triangle angles add to 180°. (360° is for four-sided shapes.)']], steps: [`${a}° + ${b}° = ${a + b}°.`, `180° − ${a + b}° = ${180 - a - b}°.`] }); },
    () => { const a = M.ri(80, 120), b = M.ri(60, 110), c = M.ri(70, 110); const d = 360 - a - b - c; if (d < 30 || d > 170) return gens[3]();
      return M.q({ text: `A quadrilateral has angles of ${a}°, ${b}° and ${c}°. What is the fourth angle?`, ans: d, ph: '95', hint: 'The angles in a quadrilateral (4-sided shape) add up to 360°.',
        wrong: [[180 - a - b - c, 'A quadrilateral\'s angles add to 360°, not 180°.']], steps: [`${a} + ${b} + ${c} = ${a + b + c}.`, `360 − ${a + b + c} = ${d}°.`] }); },
    () => { const d = M.pick([M.ri(10, 85), 90, M.ri(95, 175), M.ri(190, 350)]), type = d < 90 ? 'Acute' : d === 90 ? 'Right' : d < 180 ? 'Obtuse' : 'Reflex';
      return M.q({ text: `${M.angle([0, d], [[0, d, d + '°']])}<br>What type of angle is ${d}°?`, type: 'choice', choices: ['Acute', 'Right', 'Obtuse', 'Reflex'], ans: type, hint: 'Acute < 90° · Right = 90° · Obtuse 90°–180° · Reflex > 180°',
        wrong: ['Acute', 'Right', 'Obtuse', 'Reflex'].filter(x => x !== type).map(x => [x, `Acute is less than 90°, right is exactly 90°, obtuse is between 90° and 180°, reflex is more than 180°. ${d}° is ${type.toLowerCase()}.`]), steps: [`${d}° → ${type}.`] }); },
    () => { const a = M.ri(35, 145); if (Math.abs(a - 90) < 10) return gens[5]();
      return M.q({ text: `${M.angle([0, a, 180, 180 + a], [[0, a, a + '°'], [180, 180 + a, 'y']])}<br>Two straight lines cross. Find y.`, ans: a, ph: '50', hint: 'Vertically opposite angles (across the X) are equal.',
        wrong: [[180 - a, `${180 - a}° is the angle next to it. y is OPPOSITE ${a}°, and opposite angles are equal.`]], steps: [`y is vertically opposite ${a}°.`, `So y = ${a}°.`] }); }
  ];
  TOPICS.push({ id: 'angles', title: 'Angles & Lines', emoji: '📐', blurb: 'Types of angle, straight lines, around a point, triangles, opposite angles.', gens,
    learn: [
      { h: 'Types of angle', html: `<table class="pv"><tr><th>Acute</th><th>Right</th><th>Obtuse</th><th>Reflex</th></tr><tr><td>less than 90°</td><td>exactly 90° ∟</td><td>90°–180°</td><td>more than 180°</td></tr></table>${M.angle([0, 50], [[0, 50, '50°']])}` },
      { h: 'Angle facts to remember', html: `<ul><li>On a straight line: <b>180°</b></li><li>Around a point: <b>360°</b></li><li>In a triangle: <b>180°</b></li><li>In a quadrilateral: <b>360°</b></li><li>Vertically opposite angles are <b>equal</b></li></ul>${M.angle([0, 130, 180], [[0, 130, '130°'], [130, 180, '50°']])}<p>130° + 50° = 180° ✔</p>` },
      { h: 'Parallel and perpendicular', html: `<p><b>Parallel</b> lines never meet (like train tracks) ═. <b>Perpendicular</b> lines meet at a right angle ⊥ (like the corner of a page).</p>` },
      { h: 'Measuring with a protractor', html: `<ol class="steps"><li>Put the centre cross on the vertex (corner).</li><li>Line up 0 with one arm.</li><li>Read the scale that starts at 0 on that arm.</li></ol><p class="tip">Always estimate first: is it acute or obtuse? That tells you which scale to read.</p>` }
    ] });
})();
