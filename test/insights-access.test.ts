import assert from 'node:assert/strict'
import test from 'node:test'
import { insightScreen } from '../src/routes/insights.js'

test('los informes de personal requieren permisos del módulo',()=>{
  for(const domain of ['hr_analytics','payroll_forecast','payroll_anomalies'])assert.equal(insightScreen(domain),domain)
  assert.equal(insightScreen('vacations'),'hr_settings')
  assert.equal(insightScreen('accounting'),'accounting_statements')
  assert.equal(insightScreen('sales'),'reports')
})
