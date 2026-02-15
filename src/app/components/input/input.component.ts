import { Component, forwardRef, input, OnInit } from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { IonInput } from '@ionic/angular/standalone';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  imports: [IonInput, ReactiveFormsModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements  ControlValueAccessor {
  label = input.required<string>();
  labelPlacement = input.required<string>();
  placeholder = input.required<string>();

  constructor() {}
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};
  value: any = null;
  isDisabled = false;

  writeValue(obj: any): void {
    this.value = obj;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Handle disabled state if needed
    this.isDisabled = isDisabled;
  }

  onInput(event: Event){
    const input = event.target as HTMLInputElement;
    this.value = input.value;

    this.onChange(this.value);
  }

  onBlur(){
    this.onTouched()
  }
}
