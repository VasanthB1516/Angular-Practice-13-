import { Routes } from '@angular/router';
import { DashbaordComponent } from './components/dashbaord/dashbaord.component';
import { DataBinding } from './components/data-binding/data-binding';
import { Directives } from './components/directives/directives';
import { MyFirstComponent } from './components/my-first-component/my-first-component';
import { NgClass } from './components/ng-class/ng-class';
import { NgStyle } from './components/ng-style/ng-style';
import { NgIfComponent } from './components/ng-if/ng-if';
import { NgForComponent } from './components/ng-for-component/ng-for-component';
import { IfElseComponent } from './components/controlFlow/if-else/if-else.component';
import { ForLoopComponent } from './components/controlFlow/for-loop/for-loop.component';
import { SwitchCaseComponent } from './components/controlFlow/switch-case/switch-case.component';

export const routes: Routes = [
    {
        path:"",
        component:DashbaordComponent,
        children:[
            {
                path:'',
                redirectTo:'data-binding',
                pathMatch:'full'
            },
            {
                path:'data-binding',
                component:DataBinding,
            },
            {
                path:'directives',
                component:Directives,
            },
            {
                path:'my-first-component',
                component:MyFirstComponent,
            },
            {
                path:'ng-class',
                component:NgClass,
            },
            {
                path:'ng-style',
                component:NgStyle,
            },
            {
                path:'ng-if',
                component:NgIfComponent
            },
            {
                path:'ng-for-component',
                component:NgForComponent
            },
            {
                path:'controlFlow/if-else',
                component:IfElseComponent
            },
            {
                path:'controlFlow/for-loop',
                component:ForLoopComponent
            },
            {
                path:'controlFlow/switch-case',
                component:SwitchCaseComponent
            }
        ]
    }
];
