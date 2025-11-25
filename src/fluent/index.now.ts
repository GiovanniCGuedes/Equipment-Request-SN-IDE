import { DateColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core';

export const x_1541295_erm_equipament_request = Table({
    name: 'x_1541295_erm_equipament_request',
    label: 'Equipment Request',
    schema: {
        requester: ReferenceColumn({
            label: 'Requester',
            referenceTable: 'sys_user'
        }),
        item: StringColumn({
            label: 'Item',
            choices: {
                notebook: { label: 'Notebook', sequence: 0},
                mouse: { label: 'Mouse', sequence: 1},
                keyboard: { label: 'Keyboard', sequence: 2},
                monitor: { label: 'Monitor', sequence: 3},
            }
        }),
        justification: StringColumn({
            label: 'Justification',
            maxLength: 255
        }),
        manager: ReferenceColumn({
            label: 'Manager',
            referenceTable: 'sys_user'
        }),
        status: StringColumn({
            label: 'Status',
            readOnly: true,
            choices: {
                10: { label: 'New', sequence: 0},
                20: { label: 'Manager Approval', sequence: 1},
                30: { label: 'IT Approval', sequence: 2},
                40: { label: 'Fullfilled', sequence: 3},
                50: { label: 'Rejected', sequence: 4},
            }
        }),
        manager_approval: StringColumn({
            label: 'Manager Approval',
            readOnly: true,
            choices: {
                10: { label: 'Pending', sequence: 0 },
                20: { label: 'Approved', sequence: 1 },
                30: { label: 'Rejected', sequence: 2},
            }
        }),
        it_approval: StringColumn({
            label: 'IT Approval',
            readOnly: true,
            choices: {
                10: { label: 'Pending', sequence: 0 },
                20: { label: 'Approved', sequence: 1 },
                30: { label: 'Rejected', sequence: 2},
            }
        }),
        delivery_date: DateColumn({
            label: 'Delivery Date'
        })
    }
})